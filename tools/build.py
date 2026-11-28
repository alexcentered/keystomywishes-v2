#!/usr/bin/env python3
"""Audience pages plus a static check.

`python3 tools/build.py` checks internal links and rejects blue-heavy colors.
`python3 tools/build.py --pages` rewrites for/*/index.html only.
The homepage, SafeCircl page, and demo app are committed by hand and are not overwritten.
"""
import os, re, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[1]

def page(slug, body_class, title, description, eyebrow, h1, lead, scene, features, faqs, quote, emphasis):
    senior = ' class="aud-senior"' if body_class == 'aud-senior' else ''
    feat = '\n'.join(
        f'<article class="card"><h3>{h}</h3><p class="muted">{p}</p></article>' for h, p in features
    )
    faq = '\n'.join(
        f'<details><summary>{q}</summary><div class="a"><p>{a}</p></div></details>' for q, a in faqs
    )
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{description}">
<meta name="theme-color" content="#121214">
<link rel="icon" href="../../favicon.ico" sizes="16x16">
<link rel="stylesheet" href="../../assets/css/site.css">
</head>
<body{senior}>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap">
    <a class="brand" href="../../index.html" aria-label="KeysToMyWishes home"><img src="../../assets/img/logo-light.png" alt="KeysToMyWishes" width="150" height="44"></a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span class="sr-only">Menu</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    <nav class="site-nav" id="site-nav" aria-label="Main">
      <ul><li><a href="../../index.html#how">How it works</a></li><li><a href="../../safecircl/">SafeCircl</a></li><li><a href="../../index.html#who">Who it’s for</a></li><li><a href="../../index.html#pricing">Pricing</a></li><li><a href="../../app/">Demo</a></li></ul>
      <div class="nav-cta"><a class="btn btn-ghost" href="https://keystomywishes.com/new-login">Log in</a><a class="btn btn-primary" href="https://keystomywishes.com/new-signup">Start free 14-day trial</a></div>
    </nav>
  </div>
</header>
<main id="main">
<section class="hero">
  <div class="wrap">
    <div>
      <span class="eyebrow">{eyebrow}</span>
      <h1>{h1}</h1>
      <p class="lead">{lead}</p>
      <div class="btn-row"><a class="btn btn-primary" href="https://keystomywishes.com/new-signup">Start free 14-day trial</a><a class="btn btn-ghost" href="../../app/">See it in action</a></div>
    </div>
    <div class="scene">{scene}</div>
  </div>
</section>
<section class="alt" aria-labelledby="feat-h">
  <div class="wrap">
    <div class="section-head"><span class="eyebrow">What to set up first</span><h2 id="feat-h">{emphasis}</h2></div>
    <div class="grid cols-3">{feat}</div>
  </div>
</section>
<section id="faq" aria-labelledby="faq-h">
  <div class="wrap">
    <div class="section-head center"><span class="eyebrow">FAQ</span><h2 id="faq-h">For this situation.</h2></div>
    <div class="faq">{faq}</div>
  </div>
</section>
<section class="alt" aria-label="Example testimonial">
  <figure class="quote">
    <p class="example-flag">Example placeholder</p>
    <blockquote class="example">{quote}</blockquote>
    <figcaption>Example, not a customer. Written to show the tone.</figcaption>
  </figure>
</section>
<section class="final">
  <div class="wrap"><div class="box">
    <h2>The demo is already filled in.</h2>
    <p class="muted">No password. The yearly plan is $60 after a 14-day trial. The organizer is $12.99, $16.99, or $26.99.</p>
    <div class="btn-row"><a class="btn btn-primary" href="../../app/">Open the demo</a><a class="btn btn-ghost" href="../../index.html#pricing">See pricing</a></div>
  </div></div>
</section>
</main>
<footer class="site-footer">
  <div class="wrap">
    <div class="cols">
      <div><img src="../../assets/img/logo-light.png" alt="KeysToMyWishes" width="150" height="44" loading="lazy"><p style="margin-top:12px">Keys To My Wishes stores what your people will need, and releases it only to the people you choose.</p></div>
      <div><h2>Product</h2><ul><li><a href="../../index.html#how">How it works</a></li><li><a href="../../safecircl/">SafeCircl</a></li><li><a href="../../app/">Demo</a></li><li><a href="../../index.html#pricing">Pricing</a></li></ul></div>
      <div><h2>Who it’s for</h2><ul><li><a href="../families/">Families</a></li><li><a href="../seniors/">Seniors</a></li><li><a href="../solo/">Living solo</a></li><li><a href="../caregivers/">Caregivers</a></li><li><a href="../business-owners/">Business owners</a></li></ul></div>
      <div><h2>Contact</h2><address><a href="tel:+17477740966">747-774-0966</a><br><a href="mailto:support@keystomywishes.com">support@keystomywishes.com</a></address></div>
    </div>
    <p class="legal">© <span data-year>2026</span> KeysToMyWishes. Not a substitute for legal advice or for emergency services.</p>
  </div>
</footer>
<script src="../../assets/js/site.js" defer></script>
</body>
</html>
'''

PAGES = {
'families': page(
    'families','',
    'Keys To My Wishes for families — guardians, school, and the ICE sheet',
    'For parents of young kids: name a guardian, keep school and medical notes, and print an In Case of Emergency sheet.',
    'For families',
    'If you are not there at pickup, <span class="accent">someone should already know.</span>',
    'Parents of young children need more than a will in a drawer. Name who may take the kids, where the school and the doctor are, and put an In Case of Emergency sheet where a sitter can find it.',
    '<div class="ice"><b>IN CASE OF EMERGENCY</b><p style="margin:0">Guardian · school · pediatrician · allergies · medicines. A sheet you can print from the organizer, not a login.</p></div><p class="fine" style="margin-top:12px">Imagery direction: a paper ICE card on the dark field. No stock photos of children.</p>',
    [
        ('Guardianship, written down','The Children section of the organizer is for who should take each child, and what a court or a relative would need to hear.'),
        ('School and medical','Clinic, allergies, medicines, and the school office number live next to the guardian note, not in a group chat.'),
        ('The ICE sheet','In Case of Emergency is its own checklist section, meant to be printed and posted, with the digital copy released only if you said so.'),
    ],
    [
        ('Can I name a guardian here?','You can record who you want and where the signed papers are. Keys To My Wishes does not file a guardianship. A lawyer still does that.'),
        ('What goes on the ICE sheet?','Who to call first, allergies, medicines, and where the longer organizer is. It is the page a sitter can read without opening the vault.'),
        ('Can my partner see this while I am fine?','Yes. Share a wish or a section with them. That is not the same as release, which waits for confirmation.'),
    ],
    '“I wanted the sitter to know the pediatrician without handing her every password.”',
    'Start with the people who would pick up your kids.'
),
'seniors': page(
    'seniors','aud-senior',
    'Keys To My Wishes for seniors — a calmer check-in and a print organizer',
    'For older adults and their adult children: larger type, a paper organizer, and a simple check-in.',
    'For seniors and their adult children',
    'A book you can hold, <span class="accent">and a button that says you are OK.</span>',
    'Larger type on this page. The print organizer sits beside the screen for people who would rather write. Adult children can be emergency contacts without seeing the vault.',
    '<img src="../../assets/img/black-book.webp" alt="Black cover of the Personal Affairs Organizer" width="320" height="320" style="width:180px;margin:0 auto 12px"><p class="fine" style="text-align:center;margin:0">Imagery direction: the print book, large and quiet. The check-in is a single button in the demo.</p>',
    [
        ('The print organizer, first','Book $16.99, binder $26.99, or PDF $12.99. The demo checklist follows the booklet so the paper and the screen match.'),
        ('A calm check-in','Weekly is enough for many people. The button is large. Miss it, and the first call is still to you, not to your children.'),
        ('Adult children on the list','Up to three emergency contacts, in order. They are called only if you cannot be reached. They do not inherit the passwords by being listed.'),
    ],
    [
        ('Do I have to use the website?','No. The organizer is a book, a binder, or a PDF. The digital plan is for people who also want the check-in and the release.'),
        ('Will my children see everything if I add them?','No. Emergency contact is a phone number in a sequence. Share or release is a separate choice on each wish.'),
        ('Is the type on this page larger on purpose?','Yes. This version is set larger, and the demo check-in is one big button.'),
    ],
    '“I wanted the book on the shelf and my daughter as the person they call, not the person who has the keys today.”',
    'Paper first. The screen can wait.'
),
'solo': page(
    'solo','',
    'Keys To My Wishes if you live alone or travel — SafeCircl check-ins',
    'For people who live alone or travel: SafeCircl check-ins first, then a short list of who should be told.',
    'If you live alone or you are away',
    'Someone should notice <span class="accent">if the check-in does not come.</span>',
    'SafeCircl is the front door for a household of one. Set a check-in before a trip or a quiet week. If you miss it, Break the Glass starts with you.',
    '<div class="path" aria-hidden="true"><b></b><i></i><b></b><i></i><b></b></div><p style="margin:0">Home, then the road, then home again. A check-in at the points you choose. No trail of where you went.</p><p class="fine">Imagery direction: a route of three points, not a map and not the old SafeCircl artwork.</p>',
    [
        ('Check-ins before the paperwork','Daily on a trip, weekly at home. The demo button works. Nothing is texted from the preview.'),
        ('A friend, not only family','The person you would want called can be a friend. You can leave them one wish and not the rest.'),
        ('Travel notes that stay closed','Put the flight and the hotel in a wish that releases only if the check-in process confirms something happened.'),
    ],
    [
        ('Does this follow me all day?','No. A check-in is a tap on a schedule. It is not a location trail.'),
        ('What if I am in another time zone?','Your profile has a timezone. The due time follows the schedule you picked, from the last tap.'),
        ('Who is called if I do not answer?','You, by text and then by phone. Then up to three emergency contacts, in order.'),
    ],
    '“I travel for work and I did not want a group chat pinging me. I wanted one person to hear if I went quiet.”',
    'Put the check-in on the home screen of your plan.'
),
'caregivers': page(
    'caregivers','',
    'Keys To My Wishes for caregivers — shared now, released later',
    'For adult children managing a parent’s affairs: shared access while they are alive, and release only after confirmation.',
    'For the adult child who is already helping',
    'See what they chose to show you. <span class="accent">The rest waits.</span>',
    'Caregivers need two different doors. Shared access is what a parent hands you now. Released access is what opens only after incapacity or death is confirmed.',
    '<div class="share-demo"><div><strong>Shared</strong><p class="fine" style="margin:6px 0 0">The clinic and the medication list, while they can still change it.</p></div><em aria-hidden="true">→</em><div><strong>Released</strong><p class="fine" style="margin:6px 0 0">The will’s location, after confirmation, not because you asked.</p></div></div>',
    [
        ('Shared with me','A parent can share a wish and give you a code. The demo code DEMO-SHARE opens one example so you can see the empty state become a record.'),
        ('Released to me','A different list. It stays empty until a release rule is met. The demo code DEMO-RELEASE shows that second door without pretending a real estate was opened.'),
        ('You are not the owner','Being the caller does not make you the account holder. Their emergency-contact slot and their shared wishes are separate.'),
    ],
    [
        ('Can I set this up for my parent?','You can sit with them. The account is still theirs. Shared items are the ones they mark.'),
        ('What if they miss a check-in?','Break the Glass texts and calls them first. You are contacted only if they cannot be reached, and only if you are in the emergency order.'),
        ('Why are share and release different screens?','Because “please look at this with me” and “I have died” are not the same event. The old app hid the empty state. This one says it plainly.'),
    ],
    '“I needed the medication list this month, and I did not need the will until we were sure.”',
    'Ask for shared access. Do not assume release.'
),
'business-owners': page(
    'business-owners','',
    'Keys To My Wishes for founders and freelancers — accounts and succession',
    'For founders and freelancers: where the business accounts and passwords live, and who can keep the work going.',
    'For founders and freelancers',
    'The business should not be <span class="accent">locked in your head.</span>',
    'Clients, the bank, the registrar, and the password manager. Write where each one lives, and who may open it if you cannot. The password itself stays out of the note unless you are using the real encrypted vault.',
    '<img src="../../assets/img/laptop.webp" alt="A person organizing records on a laptop" width="800" height="425" style="border-radius:16px"><p class="fine" style="margin:10px 0 0">Imagery direction: a work desk, not a second brand. Passwords are locations, not a spreadsheet of secrets.</p>',
    [
        ('Business accounts','The organizer has a Business Owned section. The demo wish can hold the institution, the account ending, and who the banker should ask for.'),
        ('Digital and passwords','Record where the password manager is and who the recovery contact is. The demo refuses to store a real password.'),
        ('Succession','Name the person who may speak to clients for a month, and the wish that tells them where the contracts are. Release still waits for confirmation.'),
    ],
    [
        ('Should I paste passwords into a wish?','In the real app the field is encrypted and the company cannot read it. In this demo, do not type a real password. Write where it is kept.'),
        ('Is this a replacement for an operating agreement?','No. It tells the right person where the signed agreement is. Your lawyer still writes the agreement.'),
        ('Can my bookkeeper see only the business wish?','Yes. Share that wish with them and leave the personal wishes unshared.'),
    ],
    '“If I were in the hospital for a month, my producer would need the client list and not my whole life.”',
    'Write down where the business lives, and who may knock.'
),
}

def write_pages():
    for slug, html in PAGES.items():
        dest = ROOT / 'for' / slug / 'index.html'
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(html, encoding='utf-8')
        print('wrote', dest.relative_to(ROOT))

HEX = re.compile(r'#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b')
RGB = re.compile(r'rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)')

def is_blue(r, g, b):
    return b > 90 and b > r + 30 and b > g + 20

def check():
    errors = []
    exts = {'.html', '.css', '.js'}
    files = [p for p in ROOT.rglob('*') if p.suffix in exts and '.git' not in p.parts and p.name != 'build.py']
    for p in files:
        text = p.read_text(encoding='utf-8', errors='replace')
        for m in HEX.finditer(text):
            h = m.group(1)
            if len(h) == 3:
                h = ''.join(c * 2 for c in h)
            r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
            if is_blue(r, g, b):
                errors.append(f'{p.relative_to(ROOT)}: blue-heavy #{h}')
        for m in RGB.finditer(text):
            r, g, b = (int(m.group(i)) for i in (1, 2, 3))
            if is_blue(r, g, b):
                errors.append(f'{p.relative_to(ROOT)}: blue-heavy rgb({r},{g},{b})')
        if p.suffix != '.html':
            continue
        for ref in re.findall(r'(?:href|src)=["\']([^"\']+)["\']', text):
            if ref.startswith(('#', 'mailto:', 'tel:', 'data:', 'http://', 'https://')):
                continue
            target = (p.parent / ref.split('#')[0].split('?')[0]).resolve()
            if not target.exists():
                errors.append(f'{p.relative_to(ROOT)}: missing {ref}')
    if errors:
        print('\n'.join(errors))
        return 1
    print(f'checked {len(files)} files, no broken relative links, no blue-heavy colors')
    return 0

if __name__ == '__main__':
    if '--pages' in sys.argv:
        write_pages()
    sys.exit(check())
