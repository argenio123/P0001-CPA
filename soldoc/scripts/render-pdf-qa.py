#!/usr/bin/env python3
"""Render every PDF page and 2x2 contact sheets for visual QA."""

from __future__ import annotations

import argparse
import json
from pathlib import Path

import pymupdf
from pypdf import PdfReader


def fit_rect(width: float, height: float, box: pymupdf.Rect) -> pymupdf.Rect:
    scale = min(box.width / width, box.height / height)
    draw_width = width * scale
    draw_height = height * scale
    left = box.x0 + (box.width - draw_width) / 2
    top = box.y0 + (box.height - draw_height) / 2
    return pymupdf.Rect(left, top, left + draw_width, top + draw_height)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("pdf", type=Path)
    parser.add_argument("output_dir", type=Path)
    parser.add_argument("--scale", type=float, default=1.5)
    args = parser.parse_args()

    pdf_path = args.pdf.resolve()
    output_dir = args.output_dir.resolve()
    pages_dir = output_dir / "pages"
    sheets_dir = output_dir / "sheets"
    pages_dir.mkdir(parents=True, exist_ok=True)
    sheets_dir.mkdir(parents=True, exist_ok=True)

    document = pymupdf.open(pdf_path)
    logical = PdfReader(str(pdf_path))
    page_records = []
    blank_pages = []
    extracted = []

    for index, page in enumerate(document):
        page_number = index + 1
        pixmap = page.get_pixmap(matrix=pymupdf.Matrix(args.scale, args.scale), alpha=False)
        page_path = pages_dir / f"page-{page_number:03d}.png"
        pixmap.save(page_path)
        text = logical.pages[index].extract_text() or ""
        extracted.append(text)
        if len(text.strip()) < 10:
            blank_pages.append(page_number)
        page_records.append(
            {
                "page": page_number,
                "width_points": round(page.rect.width, 2),
                "height_points": round(page.rect.height, 2),
                "render_width": pixmap.width,
                "render_height": pixmap.height,
                "text_characters": len(text.strip()),
                "image": str(page_path),
            }
        )

    contact = pymupdf.open()
    sheet_width = 1600
    sheet_height = 2200
    margin = 40
    gutter = 30
    label_height = 34
    cell_width = (sheet_width - (2 * margin) - gutter) / 2
    cell_height = (sheet_height - (2 * margin) - gutter) / 2

    for start in range(0, len(document), 4):
        sheet = contact.new_page(width=sheet_width, height=sheet_height)
        sheet.draw_rect(sheet.rect, color=(0.88, 0.88, 0.88), fill=(0.96, 0.96, 0.96))
        for slot, page_index in enumerate(range(start, min(start + 4, len(document)))):
            row, column = divmod(slot, 2)
            x0 = margin + column * (cell_width + gutter)
            y0 = margin + row * (cell_height + gutter)
            sheet.insert_text((x0, y0 + 24), f"Page {page_index + 1}", fontsize=18, color=(0.1, 0.1, 0.1))
            source_page = document[page_index]
            box = pymupdf.Rect(x0, y0 + label_height, x0 + cell_width, y0 + cell_height)
            target = fit_rect(source_page.rect.width, source_page.rect.height, box)
            source_pixmap = source_page.get_pixmap(matrix=pymupdf.Matrix(1.2, 1.2), alpha=False)
            sheet.insert_image(target, pixmap=source_pixmap)
            sheet.draw_rect(target, color=(0.65, 0.65, 0.65), width=1)

    contact_pdf = output_dir / "contact-sheets.pdf"
    contact.save(contact_pdf)
    contact.close()

    contact_document = pymupdf.open(contact_pdf)
    sheet_paths = []
    for index, page in enumerate(contact_document):
        sheet_path = sheets_dir / f"sheet-{index + 1:03d}.png"
        page.get_pixmap(matrix=pymupdf.Matrix(1, 1), alpha=False).save(sheet_path)
        sheet_paths.append(str(sheet_path))

    audit = {
        "pdf": str(pdf_path),
        "file_bytes": pdf_path.stat().st_size,
        "pages": len(document),
        "blank_or_image_only_pages": blank_pages,
        "total_text_characters": sum(len(text.strip()) for text in extracted),
        "page_records": page_records,
        "contact_sheets": sheet_paths,
    }
    audit_path = output_dir / "audit.json"
    audit_path.write_text(json.dumps(audit, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({key: audit[key] for key in ("pdf", "file_bytes", "pages", "blank_or_image_only_pages", "total_text_characters")}, indent=2))
    print(f"Rendered pages: {pages_dir}")
    print(f"Contact sheets: {sheets_dir}")
    print(f"Audit: {audit_path}")


if __name__ == "__main__":
    main()
