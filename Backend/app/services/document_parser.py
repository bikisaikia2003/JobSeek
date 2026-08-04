import pymupdf4llm
import pymupdf

def CV2Text(pdf_bytes: bytes) -> str:
    """Takes raw PDF bytes as input, extracts plain text,
    formats it as markdown perfect for llms and returns it as a single string."""
    doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")
    md_text = pymupdf4llm.to_markdown(doc)
    return md_text




