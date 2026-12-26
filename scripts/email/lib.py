"""Shared pieces for Anthony's DashTrackr email templates (diazoffice public/email/).
Email-safe: tables, inline styles, 600px max, Arial. No signature (DashTrackr adds it)."""
import html, re

INK, MUTED, LINE, PAPER_DIM, RED, RED_DIM = "#0a0a0a", "#6b6b64", "#dedcd4", "#f0efea", "#ce011f", "#fae6e8"
FONT = "Arial,Helvetica,sans-serif"
SITE = "https://www.diazoffice.com"
P = f"font-family:{FONT};font-size:15px;line-height:1.6;color:{INK}"
e = html.escape


def url(path, src):
    return f"{SITE}{path}?src={src}"


def link(path, text, src):
    return f'<a href="{url(path, src)}" style="color:{RED};font-weight:700;">{e(text)}</a>'


def lead(item):
    """'Lead. Rest' -> bold lead. Plain text in, HTML out."""
    if ". " in item:
        a, b = item.split(". ", 1)
        return f"<strong>{e(a)}.</strong> {e(b)}"
    return e(item)


def ul(items_html, gap=4, bottom=10):
    lis = "".join(f'<li style="margin:0 0 {gap}px 0;">{i}</li>' for i in items_html)
    return f'<ul style="margin:0 0 {bottom}px 0;padding-left:20px;">{lis}</ul>'


def label(text, color=INK):
    return (f'<p style="margin:0 0 4px 0;font-size:11px;font-weight:700;letter-spacing:1px;'
            f'text-transform:uppercase;color:{color};">{e(text)}</p>')


def table(inner, border=INK, bottom=12, extra=""):
    return (f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" '
            f'style="border-collapse:separate;border:1px solid {border};border-radius:10px;{extra}margin:0 0 {bottom}px 0;">{inner}</table>')


def header(eyebrow, title, intro, h="h1"):
    size = 28 if h == "h1" else 24
    return f'''<p style="margin:0 0 4px 0;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:{RED};">{e(eyebrow)}</p>
<{h} style="margin:0 0 6px 0;font-family:{FONT};font-size:{size}px;line-height:1.2;font-weight:800;color:{INK};">{e(title)}</{h}>
<p style="margin:0 0 14px 0;font-size:14px;line-height:1.5;color:{MUTED};">{intro}</p>'''


def card(num, title, when, body_html, foot_html=""):
    foot = (f'<tr><td style="padding:0 16px 16px 16px;font-family:{FONT};font-size:14px;">{foot_html}</td></tr>'
            if foot_html else "")
    return table(f'''
<tr><td style="padding:16px 16px 6px 16px;font-family:{FONT};">
<span style="color:{RED};font-weight:700;font-size:14px;">{e(num)}</span>&nbsp;
<span style="color:{INK};font-weight:800;font-size:19px;">{e(title)}</span>&nbsp;
<span style="color:{MUTED};font-weight:700;font-size:11px;letter-spacing:1px;text-transform:uppercase;">{when}</span>
</td></tr>
<tr><td style="padding:6px 16px {4 if foot else 10}px 16px;font-family:{FONT};font-size:14px;line-height:1.5;color:{INK};">{body_html}</td></tr>{foot}''')


def rows(items, big=None, left=120):
    """items: (label_html, content_html). Stacked two-column rows in a bordered box."""
    out = []
    for i, (lab, content) in enumerate(items):
        hi = i == big
        bg = f"background-color:{RED_DIM};" if hi else ""
        bd = "" if i == len(items) - 1 else f"border-bottom:1px solid {LINE};"
        out.append(f'''<tr>
<td width="{left}" valign="top" style="{bg}{bd}padding:10px 8px 10px 14px;font-family:{FONT};font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:{RED if hi else MUTED};">{lab}</td>
<td valign="top" style="{bg}{bd}padding:10px 14px 10px 4px;font-family:{FONT};font-size:14px;line-height:1.45;color:{INK};">{content}</td>
</tr>''')
    return table("".join(out), extra="overflow:hidden;")


def callout(title, text_html):
    return f'''<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 12px 0;">
<tr><td style="background-color:{PAPER_DIM};border-left:4px solid {RED};border-radius:6px;padding:14px 16px;font-family:{FONT};font-size:14px;line-height:1.5;color:{INK};">
<strong style="font-size:15px;">{e(title)}</strong><br>{text_html}
</td></tr></table>'''


def box(title, items_html, note=""):
    n = f'<p style="margin:4px 0 8px 0;font-size:12px;line-height:1.5;color:{MUTED};">{note}</p>' if note else ""
    return table(f'''<tr><td style="padding:16px 16px 8px 16px;font-family:{FONT};font-size:14px;line-height:1.5;color:{INK};">
{label(title, RED)}
<ul style="margin:6px 0 6px 0;padding-left:20px;">{"".join(f'<li style="margin:0 0 6px 0;">{i}</li>' for i in items_html)}</ul>{n}
</td></tr>''', border=LINE)


def small(text_html):
    return f'<p style="margin:0 0 12px 0;font-family:{FONT};font-size:12px;line-height:1.5;color:{MUTED};">{text_html}</p>'


def page(lang, title, greeting, blocks, closing):
    """blocks: list of HTML chunks for the design. closing: list of HTML paragraphs."""
    body = "\n".join(f'<tr><td style="padding:0;font-family:{FONT};">{b}</td></tr>' for b in blocks)
    close = "".join(f'<p style="margin:0 0 14px 0;">{c}</p>' for c in closing)
    html_out = _page(lang, title, greeting, body, close)
    return re.sub(r"\((\d{3})\) (\d{3})-(\d{4})", r'<span style="white-space:nowrap;">(\1) \2-\3</span>', html_out)


def _page(lang, title, greeting, body, close):
    return f'''<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>{e(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:#ffffff;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">
<tr><td style="{P};padding:0 0 14px 0;">{e(greeting)}</td></tr>
<tr><td style="{P};padding:0 0 18px 0;">{{{{message}}}}</td></tr>
{body}
<tr><td style="{P};padding:8px 0 0 0;">{close}</td></tr>
</table>
</body>
</html>
'''


GREET = {"en": "Hi {{first_name}},", "es": "Hola {{first_name}}:"}
QUESTIONS = {"en": "Any questions, just reply or give me a call.",
             "es": "Si tiene preguntas, responda a este correo o llámeme."}
