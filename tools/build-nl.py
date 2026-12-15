#!/usr/bin/env python3
"""Generate the Dutch pages in nl/ from the English pages in the project root.

Run after changing any English page or data/translations-nl.js:  python3 tools/build-nl.py
Also refreshes the language switch and hreflang tags in the English pages.
"""
import glob, html, json, os, re, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE_URL = "https://olenkoo.github.io/Potfolio/"  # used for hreflang tags; change if the site address changes

translations = open(f"{ROOT}/data/translations-nl.js", encoding="utf-8").read()
NL = json.loads(translations[translations.index("{"):translations.rindex("}") + 1])


def lookup(text):
    return NL.get(html.unescape(text.strip()))


def translate_text(match):
    text = match.group(1)
    dutch = lookup(text)
    if not dutch:
        return match.group(0)
    lead, trail = text[:len(text) - len(text.lstrip())], text[len(text.rstrip()):]
    return ">" + lead + html.escape(dutch, quote=False) + trail + "<"


def translate_attribute(match):
    dutch = lookup(match.group(2))
    return f'{match.group(1)}="{html.escape(dutch) if dutch else match.group(2)}"'


def translate_page(source):
    # Markup-bearing headings: <h1 data-i18n="key">English</h1> -> Dutch HTML
    source = re.sub(r'(<(\w+)[^>]*data-i18n="([^"]+)"[^>]*>).*?(</\2>)', lambda m: m.group(1) + NL[m.group(3)] + m.group(4), source, flags=re.S)
    # Leave scripts untouched; translate text nodes and the alt, aria-label and content attributes elsewhere
    parts = re.split(r"(<script.*?</script>)", source, flags=re.S)
    for i, part in enumerate(parts):
        if part.startswith("<script"):
            continue
        part = re.sub(r">([^<>]+)<", translate_text, part)
        parts[i] = re.sub(r'\b(alt|aria-label|content)="([^"]*)"', translate_attribute, part)
    return "".join(parts)


def block(marker, content, source):
    return re.sub(rf"<!--{marker}-->.*?<!--/{marker}-->", lambda _: f"<!--{marker}-->{content}<!--/{marker}-->", source, flags=re.S)


def alternates(page):
    return "".join(f'<link rel="alternate" hreflang="{code}" href="{SITE_URL}{path}{page}">' for code, path in (("en", ""), ("nl", "nl/"), ("x-default", "")))


shutil.rmtree(f"{ROOT}/nl", ignore_errors=True)
os.makedirs(f"{ROOT}/nl")
for path in sorted(glob.glob(f"{ROOT}/*.html")):
    page = os.path.basename(path)
    english = open(path, encoding="utf-8").read()
    english = block("alternates", alternates(page), english)
    english = block("lang-switch", f'<span class="lang-switch"><span aria-current="true">EN</span><a href="nl/{page}" hreflang="nl" lang="nl">NL</a></span>', english)
    open(path, "w", encoding="utf-8").write(english)

    dutch = translate_page(english)
    dutch = dutch.replace('<html lang="en">', '<html lang="nl">')
    dutch = re.sub(r'\b(href|src)="(css|js|data|assets)/', r'\1="../\2/', dutch)
    dutch = dutch.replace('<script src="../js/i18n.js">', '<script src="../data/translations-nl.js"></script><script src="../js/i18n.js">')
    dutch = block("lang-switch", f'<span class="lang-switch"><a href="../{page}" hreflang="en" lang="en">EN</a><span aria-current="true">NL</span></span>', dutch)
    open(f"{ROOT}/nl/{page}", "w", encoding="utf-8").write(dutch)
print(f"Generated {len(glob.glob(ROOT + '/nl/*.html'))} Dutch pages in nl/")
