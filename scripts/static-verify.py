from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import os
root = Path("out")
base = os.environ.get("NEXT_PUBLIC_PORTFOLIO_BASE_PATH", "").rstrip("/")
assert (root / "index.html").is_file(), "Missing exported home"
assert not (root / "api").exists() and not (root / "admin").exists(), "Unexpected server-only route"
errors = []
class Check(HTMLParser):
    def __init__(self, page):
        super().__init__()
        self.page = page
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "form":
            errors.append(f"{self.page}: unexpected form")
        v = a.get("href") if tag == "a" else a.get("src") if tag in {"script","img"} else None
        if not v or not v.startswith("/") or v.startswith("//"):
            return
        path = unquote(urlsplit(v).path)
        if base and not (path == base or path.startswith(base + "/")):
            errors.append(f"{self.page}: missing base path: {v}")
            return
        target = root / path[len(base):].lstrip("/")
        if not (target.is_file() or (target / "index.html").is_file() or target.with_suffix(".html").is_file()):
            errors.append(f"{self.page}: missing exported target: {v}")
pages = list(root.rglob("*.html"))
for p in pages:
    Check(p).feed(p.read_text(encoding="utf-8"))
home = (root / "index.html").read_text(encoding="utf-8")
for x in ("https://wa.me/", "tel:", "linkedin.com/company/"):
    if x not in home: errors.append("Missing contact link " + x)
if errors: raise SystemExit("\n".join(errors))
print(f"STATIC01_EXPORT_LINK_CHECK=PASS ({len(pages)} HTML pages)")
