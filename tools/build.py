#!/usr/bin/env python3
"""Writes index.html and safecircl/index.html at the repository root (the GitHub Pages site).
Copy facts only from keystomywishes.com and safecircl.com. Placeholders use class="placeholder"."""
import os
SITE=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP='https://keystomywishes.com'
LOGIN=APP+'/new-login'; SIGNUP=APP+'/new-signup'; PRODUCTS=APP+'/products'
PRIVACY=APP+'/privacy-policy'; TERMS=APP+'/terms-of-use'
AMAZON='https://www.amazon.com/dp/B0D7V33HFM'

I={ # inline icons (stroke, currentColor)
 'lock':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
 'shield':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
 'key':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/></svg>',
 'users':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c1.8.8 3 2.6 3.5 5.2"/></svg>',
 'clock':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 'heart':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-9-8.6C1.6 8.2 3.4 5 6.6 5c2 0 3.4 1.1 5.4 3 2-1.9 3.4-3 5.4-3 3.2 0 5 3.2 3.6 6.4C19 15.6 12 20 12 20z"/></svg>',
 'book':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M4 17a3 3 0 0 1 3-3h11"/></svg>',
 'cloud':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 18z"/></svg>',
 'finger':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 11a5 5 0 0 1 10 0v2"/><path d="M12 11v6M9.5 13.5V18M14.5 14v4M4.5 9a8 8 0 0 1 15 0"/></svg>',
 'bell':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>',
 'pin':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
 'doc':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',
 'menu':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
}
def ic(n): return f'<span class="icon">{I[n]}</span>'

def head(title,desc,canon,og_img,root,current):
    nav=[('How it works',f'{root}index.html#how'),('safeCircl',f'{root}safecircl/'),('Organizer',f'{root}index.html#organizer'),('Pricing',f'{root}index.html#pricing'),('FAQ',f'{root}index.html#faq')]
    if current=='sc':
        nav=[('Home',f'{root}index.html'),('How it works','#how'),('Features','#features'),('Pricing','#pricing'),('FAQ','#faq')]
    items=''.join(f'<li><a href="{h}"{" aria-current=\"page\"" if (current=="sc" and t=="safeCircl") else ""}>{t}</a></li>' for t,h in nav)
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{canon}">
<meta name="theme-color" content="#121214">
<meta property="og:type" content="website">
<meta property="og:site_name" content="KeysToMyWishes">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{canon}">
<meta property="og:image" content="https://keystomywishes.com/{og_img}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@KeysToMyWishes">
<link rel="icon" href="{root}favicon.ico" sizes="16x16">
<link rel="stylesheet" href="{root}assets/css/site.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap">
    <a class="brand" href="{root}index.html" aria-label="KeysToMyWishes home"><img src="{root}assets/img/logo-light.png" alt="KeysToMyWishes" width="150" height="44"></a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span class="sr-only">Menu</span>{I['menu']}</button>
    <nav class="site-nav" id="site-nav" aria-label="Main">
      <ul>{items}</ul>
      <div class="nav-cta"><a class="btn btn-ghost" href="{LOGIN}">Log in</a><a class="btn btn-primary" href="{SIGNUP}">Start free 14-day trial</a></div>
    </nav>
  </div>
</header>
'''
def foot(root):
    return f'''<footer class="site-footer">
  <div class="wrap">
    <div class="cols">
      <div><img src="{root}assets/img/logo-light.png" alt="KeysToMyWishes" width="150" height="44" loading="lazy"><p style="margin-top:12px">All-in-one print and digital storage for your private information and the release of your last wishes. Founded by software developer Randall Arnwine.</p></div>
      <div><h2>Product</h2><ul><li><a href="{root}index.html#how">How it works</a></li><li><a href="{root}safecircl/">safeCircl check-ins</a></li><li><a href="{root}index.html#organizer">Personal Affairs Organizer</a></li><li><a href="{root}index.html#pricing">Pricing</a></li></ul></div>
      <div><h2>Account</h2><ul><li><a href="{LOGIN}">Log in</a></li><li><a href="{SIGNUP}">Start free trial</a></li><li><a href="{PRODUCTS}">Shop organizers</a></li><li><a href="{PRIVACY}">Privacy Policy</a></li><li><a href="{TERMS}">Terms of Use</a></li></ul></div>
      <div><h2>Contact</h2><address><a href="tel:+17477740966">747-774-0966</a><br><a href="mailto:support@keystomywishes.com">support@keystomywishes.com</a><br>21550 W Oxnard St, Suite #300<br>Woodland Hills, CA 91367</address>
        <ul style="margin-top:10px"><li><a href="https://www.instagram.com/keystomywishes/" rel="noopener">Instagram</a> · <a href="https://twitter.com/KeysToMyWishes" rel="noopener">X / Twitter</a> · <a href="https://www.linkedin.com/company/keystomywishes/" rel="noopener">LinkedIn</a></li></ul></div>
    </div>
    <p class="legal">© <span data-year>2026</span> KeysToMyWishes. KeysToMyWishes and safeCircl are not a replacement for legal advice or for 911 and emergency services.</p>
  </div>
</footer>
<script src="{root}assets/js/site.js" defer></script>
</body>
</html>
'''
def faq(items):
    return '\n'.join(f'<details><summary>{q}</summary><div class="a">{a}</div></details>' for q,a in items)

# ======================= HOME =======================
home=head('KeysToMyWishes — Store, organize and release your final wishes',
 'Keep your important documents, passwords, memories and final wishes in one secure place, released only to the people you choose upon your incapacitation or death. Free 14-day trial.',
 'https://keystomywishes.com/','assets/img/og-home.png','','home')+f'''<main id="main">

<section class="hero">
  <div class="wrap">
    <div>
      <span class="eyebrow">Be prepared · Be remembered</span>
      <h1>Give your family clarity, <span class="accent">not a scavenger hunt.</span></h1>
      <p class="lead">Store, organize and share your most important documents, memories and final wishes in one secure place. They stay private until the moment they’re needed, then go only to the people you choose.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="{SIGNUP}">Start your free 14-day trial</a>
        <a class="btn btn-ghost" href="#how">See how it works</a>
      </div>
      <ul class="trust" aria-label="Security highlights">
        <li>{I['lock']}256-bit encryption</li><li>{I['shield']}Multi-factor authentication</li><li>{I['key']}Released only to people you choose</li>
      </ul>
    </div>
    <div class="hero-media"><img src="assets/img/peace-of-mind.webp" alt="Illustration of a woman relaxing with a cup of tea, captioned “Peace of mind for all”" width="520" height="520" fetchpriority="high"></div>
  </div>
</section>

<section class="problem alt" aria-labelledby="problem-h">
  <div class="wrap">
    <div>
      <span class="eyebrow">Why it matters</span>
      <h2 id="problem-h">When the time comes, your loved ones shouldn’t be left guessing.</h2>
      <p class="muted">Today, settling someone’s affairs usually means countless hours:</p>
      <ul class="check">
        <li>Looking for the key and password to the safe</li>
        <li>Digging through mountains of paperwork for important documents</li>
        <li>Flipping through notebooks in search of passwords</li>
        <li>Sifting through files on hard drives, not sure what to make of any of it</li>
      </ul>
      <p class="muted" style="margin-top:1em">KeysToMyWishes was started in 2011, after founder and software developer Randall Arnwine had to settle his brother’s affairs and found it overwhelming. It’s his simple, safe answer so no one else has to go through that in the middle of their grief.</p>
    </div>
    <img src="assets/img/laptop.webp" alt="A woman organizing her information on a laptop" width="800" height="425" loading="lazy">
  </div>
</section>

<section id="how" aria-labelledby="how-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">How it works</span>
      <h2 id="how-h">Set it up once. We keep in touch.</h2>
      <p class="muted">Four steps to make sure that if something unexpectedly happens to you, your family is told everything you want them to have.</p>
    </div>
    <ol class="steps cols-2" style="list-style:none;padding:0;margin:0">
      <li class="step"><h3>Sign up</h3><p>Create your account and start your free 14-day trial.</p></li>
      <li class="step"><h3>Add your emergency contacts</h3><p>Enter up to 3 emergency contacts, and choose which loved ones receive which information.</p></li>
      <li class="step"><h3>Enter your wishes</h3><p>Upload documents, passwords, account details, photos and videos, or just record where your important papers are kept.</p></li>
      <li class="step"><h3>Choose how often we check in</h3><p>Pick your Keep In Touch plan. One tap on the Check-In button tells us you’re okay.</p>
        <div class="chips" aria-label="Check-in frequencies"><span>Daily</span><span>M-W-F or T-Th-Sa</span><span>Weekly</span><span>Monthly</span><span>Quarterly</span><span>Yearly</span></div></li>
    </ol>

    <div class="grid cols-3" style="margin-top:48px">
      <article class="card">{ic('bell')}<h3>If you miss a check-in</h3><p class="muted">If you don’t check in within your plan’s window and we can’t reach you, your designated emergency contact is notified within a short time.</p></article>
      <article class="card">{ic('shield')}<h3>“Break the Glass”</h3><p class="muted">If a loved one tells us something has happened, we text you, then call you, then reach your emergency contacts. Only after they confirm a catastrophic event do we release what you’ve designated.</p></article>
      <article class="card">{ic('doc')}<h3>Emergency cards</h3><p class="muted">With a service plan we send you 3 emergency cards with our contact details. Place them around your home so whoever finds you knows to call us.</p></article>
    </div>
  </div>
</section>

<section class="spotlight" id="safecircl" aria-labelledby="sc-h">
  <div class="wrap">
    <div>
      <span class="eyebrow">New · safeCircl</span>
      <h2 id="sc-h">Everyday check-ins for the people you care about.</h2>
      <p class="muted">safeCircl brings the same check-in idea to daily life. Schedule a check-in before a late drive home, a solo trip or a first date. Tap <b>“I’m OK”</b> whenever you want your circle to know you’re safe. If you miss a scheduled check-in, safeCircl can automatically notify the contacts you chose.</p>
      <ul class="check">
        <li><b>Trusted Circle:</b> family, friends or caregivers you pick</li>
        <li><b>Smart check-ins:</b> reminders before they’re due, and a quick confirmation</li>
        <li><b>Secure Safety Pages:</b> notes, photos and meeting details shared only if you miss a check-in</li>
        <li><b>Simple Mode:</b> big buttons for seniors and anyone who wants just the essentials</li>
      </ul>
      <p class="status" role="note"><span aria-hidden="true">●</span><span>The safeCircl mobile app is in development and will be on the App Store and Google Play at launch. Founding member pricing starts at $0.</span></p>
      <div class="btn-row"><a class="btn btn-primary" href="safecircl/">Explore safeCircl</a><a class="btn btn-ghost" href="safecircl/#pricing">See safeCircl plans</a></div>
    </div>
    <div class="spot-card">
      <div class="spot-media"><img src="assets/img/mode-standard.webp" alt="safeCircl Standard Mode screen showing check-in status and contacts" width="360" height="729" loading="lazy"><img src="assets/img/mode-simple.webp" alt="safeCircl Simple Mode screen with a large I'm OK button" width="360" height="729" loading="lazy"></div>
    </div>
  </div>
</section>

<section class="alt" id="organizer" aria-labelledby="org-h">
  <div class="wrap">
    <div class="section-head">
      <span class="eyebrow">Your comfort, your choice</span>
      <h2 id="org-h">Digital, on paper, or both.</h2>
      <p class="muted">Our platform is highly secure, but we understand you’re protective of your private information. So you choose how it’s organized and stored.</p>
    </div>
    <div class="grid cols-3">
      <article class="card">{ic('cloud')}<h3>Digital storage</h3><p class="muted">Upload your information to our encrypted platform and choose who receives it after you’ve become incapacitated or passed. 2 GB of storage, including photos and videos.</p></article>
      <article class="card">{ic('book')}<h3>Personal Affairs Organizer</h3><p class="muted">A comprehensive 36-page book with 25 easy-to-fill estate templates: bank accounts, insurance, credit cards, passwords, last wishes and more. Available as print book, binder or interactive PDF.</p>
        <div class="books" aria-label="Available covers"><figure><img src="assets/img/black-book.webp" alt="Black cover" width="320" height="320" loading="lazy"><figcaption>BLACK</figcaption></figure><figure><img src="assets/img/pink-book.webp" alt="Pink cover" width="320" height="320" loading="lazy"><figcaption>PINK</figcaption></figure><figure><img src="assets/img/purple-book.webp" alt="Purple cover" width="320" height="320" loading="lazy"><figcaption>PURPLE</figcaption></figure><figure><img src="assets/img/white-book.webp" alt="White cover" width="320" height="320" loading="lazy"><figcaption>WHITE</figcaption></figure></div></article>
      <article class="card">{ic('key')}<h3>Both together</h3><p class="muted">Still hesitant about keeping information online? Store only the <em>location</em> of your organizer, or the password to the device that holds your PDF. We’ll tell your loved ones what they need when it’s time.</p></article>
    </div>
  </div>
</section>

<section id="pricing" aria-labelledby="price-h">
  <div class="wrap">
    <div class="section-head center">
      <span class="eyebrow">Pricing</span>
      <h2 id="price-h">Simple, upfront pricing.</h2>
      <p class="muted">Every service plan starts with a free 14-day trial.</p>
    </div>
    <div class="price-grid">
      <article class="price">
        <h3>Personal Affairs Organizer</h3>
        <p class="muted">Get organized on paper or on your own device.</p>
        <ul class="price-list"><li>Print book <b>$16.99</b></li><li>Binder <b>$26.99</b></li><li>Interactive PDF <b>$12.99</b></li></ul>
        <div class="btn-row"><a class="btn btn-ghost" href="{PRODUCTS}">Buy now</a><a class="btn btn-ghost" href="{AMAZON}" rel="noopener">Book on Amazon</a></div>
      </article>
      <article class="price featured">
        <span class="tag">Most complete</span>
        <h3>Yearly KTMW Service Plan</h3>
        <div class="amount">$60.00 <small>/ year</small></div>
        <ul class="check"><li>Secure digital storage (2 GB)</li><li>Keep In Touch check-ins</li><li>Release of your wishes to designated loved ones</li><li>3 emergency cards</li></ul>
        <a class="btn btn-primary" href="{SIGNUP}">Start free 14-day trial</a>
      </article>
      <article class="price">
        <h3>Organizer + Service Plan</h3>
        <p class="muted">The book or PDF at home, with its location or device password stored with us.</p>
        <ul class="price-list"><li>Print book + plan <b>$76.99</b></li><li>Binder + plan <b>$86.99</b></li><li>PDF + plan <b>$72.99</b></li></ul>
        <a class="btn btn-ghost" href="{SIGNUP}">Start free 14-day trial</a>
      </article>
    </div>
    <p class="note" style="text-align:center;margin-top:18px">Looking for safeCircl’s everyday check-in plans? <a href="safecircl/#pricing">See safeCircl pricing</a>.</p>
  </div>
</section>

<section class="alt" aria-labelledby="sec-h">
  <div class="wrap">
    <div class="section-head center">
      <span class="eyebrow">Trust &amp; security</span>
      <h2 id="sec-h">Private until it’s needed.</h2>
      <p class="muted">You decide who gets access, when, and under what circumstances.</p>
    </div>
    <div class="sec-grid">
      <article class="card">{ic('lock')}<h3>256-bit encryption</h3><p class="muted">Airtight digital storage. KeysToMyWishes won’t be able to see your private information.</p></article>
      <article class="card">{ic('shield')}<h3>Multi-factor authentication</h3><p class="muted">Optional two-factor authentication for a secure log-in.</p></article>
      <article class="card">{ic('finger')}<h3>Biometric log-in</h3><p class="muted">The mobile app supports fingerprint identification, so there’s one less password to remember.</p></article>
      <article class="card">{ic('users')}<h3>Only who you choose</h3><p class="muted">Emergency contacts can’t see what’s in your vault unless they’re the recipient of specific items.</p></article>
      <article class="card">{ic('key')}<h3>Confirmed before release</h3><p class="muted">Information is released only after your incapacitation or death is confirmed through our Break the Glass process.</p></article>
      <article class="card">{ic('heart')}<h3>40+ years of experience</h3><p class="muted">Built on over 40 years of software development experience.</p></article>
    </div>
  </div>
</section>

<section aria-label="Testimonial">
  <figure class="quote">
    <div class="avatar" aria-hidden="true">GA</div>
    <blockquote>“I am single and somewhat of a private person, especially as it pertains to my financial affairs. I love the fact that I can simply make an entry into Keys with the location of my important documents without having to give this information to someone.”</blockquote>
    <figcaption>Greg A., KeysToMyWishes user</figcaption>
  </figure>
</section>

<section class="alt" id="faq" aria-labelledby="faq-h">
  <div class="wrap">
    <div class="section-head center"><span class="eyebrow">FAQ</span><h2 id="faq-h">Questions, answered.</h2></div>
    <div class="faq">
{faq([
 ("Can’t I just use a cloud storage app?","<p>You can, but you won’t be sure your wishes reach the right people, and your loved ones would still need the password to your account. KeysToMyWishes keeps everything in one place and releases it to the people you designate.</p>"),
 ("Can’t I keep everything in a safe place at home?","<p>Absolutely. That’s why we offer the Personal Affairs Organizer, which covers power of attorney, businesses, family heirlooms and anything related to your last wishes. You can buy it without a digital plan.</p>"),
 ("What can I store?","<p>Anything, but we recommend the estate planning documents your loved ones will need: wills and trusts, attorney information, important passwords, real estate information, bank account numbers, stocks and bonds. You can also store photos and videos you don’t want shared until you’re gone.</p>"),
 ("Will KeysToMyWishes be able to see my private information?","<p>No. With multi-factor authentication and 256-bit encryption, you get a secure log-in and up-to-date protection.</p>"),
 ("How will you know when to release my information?","<p>When we receive word that you’ve become incapacitated or passed away, or when you miss check-ins and we can’t reach you. We then follow the Break the Glass process before releasing anything.</p>"),
 ("Can I leave something to a friend without a family member knowing?","<p>Yes. Only the predesignated loved ones you choose will know what you’ve stored for them, and they receive it upon your incapacitation or death.</p>"),
 ("How is safeCircl different?","<p>KeysToMyWishes protects your wishes and documents for the long term. safeCircl is for everyday moments: scheduled check-ins and one-tap “I’m OK” messages to your trusted circle. <a href=\"safecircl/\">Learn about safeCircl</a>.</p>"),
])}
    </div>
  </div>
</section>

<section class="final">
  <div class="wrap"><div class="box">
    <h2>Start today. Because peace of mind shouldn’t wait.</h2>
    <p class="muted">Try KeysToMyWishes free for 14 days.</p>
    <div class="btn-row"><a class="btn btn-primary" href="{SIGNUP}">Start your free 14-day trial</a><a class="btn btn-ghost" href="mailto:support@keystomywishes.com">Talk to us</a></div>
  </div></div>
</section>
</main>
'''+foot('')
os.makedirs(os.path.join(SITE,'safecircl'), exist_ok=True)
open(os.path.join(SITE,'index.html'),'w').write(home)

# ======================= SAFECIRCL =======================
R='../'
def yes(): return '<td class="yes"><span aria-hidden="true">✓</span><span class="sr-only">Included</span></td>'
def no(): return '<td class="no"><span aria-hidden="true">—</span><span class="sr-only">Not included</span></td>'
rows=[('Monthly price','$0','$5.99','$12.99'),('Scheduled check-ins','1 per day','Unlimited','Unlimited'),('Trusted contacts','1','Unlimited*','Unlimited*'),
('“I’m OK” notifications',1,1,1),('SMS message templates',0,1,1),('Check-in reminders',1,1,1),('Secure Safety Pages',0,1,1),('Event details',0,1,1),('Photo uploads',0,1,1),('Multiple daily check-ins',0,1,1),
('Individual user accounts','1','1','Up to 6'),('Family circle management',0,0,1),('Standard Mode',1,1,1),('Simple Mode',1,1,1),('Ad-free experience',0,1,1)]
def cell(v):
    if v==1: return yes()
    if v==0: return no()
    return f'<td>{v}</td>'
table=''.join(f'<tr><th scope="row">{r[0]}</th>{"".join(cell(v) for v in r[1:])}</tr>' for r in rows)
store=f'<div class="badge-row" aria-label="App store availability"><span class="store" aria-disabled="true"><small>Coming soon to the</small><strong>App Store</strong></span><span class="store" aria-disabled="true"><small>Coming soon to</small><strong>Google Play</strong></span></div>'
sc=head('safeCircl — Peace of mind in one tap | KeysToMyWishes',
 'safeCircl lets you schedule check-ins and send one-tap “I’m OK” messages to your trusted circle. Miss a check-in and your chosen contacts can be notified automatically. A KeysToMyWishes feature.',
 'https://keystomywishes.com/safecircl/','assets/img/og-safecircl.png',R,'sc')+f'''<main id="main">
<section class="hero sc-hero">
  <div class="wrap">
    <div>
      <span class="pill"><span class="dot" aria-hidden="true"></span>safeCircl · a KeysToMyWishes feature</span>
      <h1 style="margin-top:16px">Peace of mind <span class="accent">in one tap.</span></h1>
      <p class="lead">Heading home, traveling alone, meeting someone for the first time, or just checking in with family? safeCircl makes it easy to let the people you care about know you’re safe.</p>
      <div class="btn-row"><a class="btn btn-primary" href="#pricing">See founding member plans</a><a class="btn btn-ghost" href="#how">How it works</a></div>
      {store}
      <p class="note" style="margin-top:10px">The safeCircl mobile app is in development and will be available on the App Store and Google Play at launch.</p>
    </div>
    <div class="hero-media"><img src="{R}assets/img/safecircl-hero.webp" alt="safeCircl logo: an older man and his daughter smiling inside a heart, with the words Check in · Peace of mind" width="640" height="640" fetchpriority="high"></div>
  </div>
</section>

<section class="alt" id="how" aria-labelledby="how-h">
  <div class="wrap">
    <div class="section-head center"><span class="eyebrow">How safeCircl works</span><h2 id="how-h">Three small steps. Real reassurance.</h2></div>
    <ol class="grid cols-3" style="list-style:none;padding:0;margin:0">
      <li class="card">{ic('users')}<h3>1. Create your Trusted Circle</h3><p class="muted">Add the family, friends, loved ones or caregivers who matter most.</p></li>
      <li class="card">{ic('clock')}<h3>2. Schedule a check-in</h3><p class="muted">Set one for later today, tonight, or any future date and time. We’ll remind you before it’s due.</p></li>
      <li class="card">{ic('heart')}<h3>3. Check in or send “I’m OK”</h3><p class="muted">One tap lets your circle know you’re safe. Miss a scheduled check-in and safeCircl can automatically notify your selected contacts.</p></li>
    </ol>
  </div>
</section>

<section id="features" aria-labelledby="feat-h">
  <div class="wrap">
    <div class="section-head"><span class="eyebrow">Features</span><h2 id="feat-h">Safety that keeps loved ones informed, without the fuss.</h2><p class="muted">Life doesn’t always need an emergency. Sometimes all someone needs is a simple message that says “I’m OK.”</p></div>
    <div class="grid cols-3">
      <article class="card">{ic('heart')}<h3>The “I’m OK” button</h3><p class="muted">Instantly notify your trusted circle. No scheduled check-in needed.</p><ul class="check"><li>Arriving home safely</li><li>Finishing a hike</li><li>Leaving work late</li><li>Returning from a date</li><li>Landing after a flight</li></ul></article>
      <article class="card">{ic('bell')}<h3>Smart check-ins</h3><p class="muted">Safety that works in the background. safeCircl will:</p><ul class="check"><li>Send reminders before check-ins are due</li><li>Track your scheduled check-ins</li><li>Let you confirm quickly</li><li>Notify trusted contacts only if needed</li></ul></article>
      <article class="card">{ic('doc')}<h3>Secure Safety Pages</h3><p class="muted">With Plus and Family, build a private page that’s shared only if you miss a scheduled check-in. Your contacts get a secure link.</p><ul class="check"><li>Event details, notes &amp; instructions</li><li>Photos and meeting locations</li><li>Vehicle information</li><li>Other important context</li></ul></article>
    </div>
  </div>
</section>

<section class="alt" aria-labelledby="circle-h">
  <div class="wrap">
    <div class="section-head center"><span class="eyebrow">Your circle, your rules</span><h2 id="circle-h">Share only when you choose.</h2><p class="muted">No constant tracking, just intentional messages on your terms.</p></div>
    <div class="sec-grid four">
      <article class="card">{ic('users')}<h3>You call the shots</h3><p class="muted">Only your circle sees your messages. You choose who and when. We never sell your data.</p></article>
      <article class="card">{ic('pin')}<h3>GPS only on your terms</h3><p class="muted">No 24/7 tracking. Location is shared only when you press “I’m OK”, “Check-In” or “Help”, and only with your permission.</p></article>
      <article class="card">{ic('heart')}<h3>A small, close circle</h3><p class="muted">Only the people you’d wake in the middle of the night.</p><p class="placeholder">safecircl.com says both “maximum 6 people” and “unlimited trusted contacts” on Plus/Family. Confirm the real limit before publishing.</p></article>
      <article class="card">{ic('bell')}<h3>No app needed for contacts</h3><p class="muted">Trusted contacts get SMS and email notifications even without the app installed.</p></article>
    </div>
  </div>
</section>

<section aria-labelledby="modes-h">
  <div class="wrap">
    <div class="section-head center"><span class="eyebrow">Designed for everyone</span><h2 id="modes-h">Two modes. One purpose.</h2><p class="muted">Whether you’re a student, traveler, parent, caregiver or senior, safeCircl adapts to you.</p></div>
    <div class="modes">
      <article class="card mode"><img src="{R}assets/img/mode-standard.webp" alt="Standard Mode screen" width="360" height="729" loading="lazy"><div><h3>Standard Mode</h3><p class="muted">Complete visibility and control.</p><ul class="check"><li>Last check-in status &amp; upcoming check-ins</li><li>GPS status</li><li>Contact circle &amp; check-in management</li><li>Safety event details</li><li>Full dashboard experience</li></ul></div></article>
      <article class="card mode"><img src="{R}assets/img/mode-simple.webp" alt="Simple Mode screen with large buttons" width="360" height="729" loading="lazy"><div><h3>Simple Mode</h3><p class="muted">Clean and distraction-free, with large, easy buttons. Perfect for seniors, caregivers and anyone who prefers simplicity.</p><div class="big-buttons" aria-hidden="true"><span>I’m OK</span><span>Check-In (when scheduled)</span><span>Emergency Help</span></div></div></article>
    </div>
  </div>
</section>

<section class="alt" aria-labelledby="uses-h">
  <div class="wrap">
    <div class="section-head center"><span class="eyebrow">Real-life use cases</span><h2 id="uses-h">Made for the moments that matter.</h2></div>
    <div class="uses">
      <article class="card"><h3>Meeting someone new</h3><p class="muted">Create a Secure Safety Page with details, photos and notes, shared only if you miss your check-in.</p></article>
      <article class="card"><h3>College students</h3><p class="muted">Let family know you’ve arrived safely.</p></article>
      <article class="card"><h3>Families</h3><p class="muted">Stay connected and reassured throughout the day.</p></article>
      <article class="card"><h3>Travelers</h3><p class="muted">Check in during trips and solo adventures.</p></article>
      <article class="card"><h3>Seniors</h3><p class="muted">Simple daily check-ins for peace of mind.</p></article>
    </div>
  </div>
</section>

<section id="pricing" aria-labelledby="price-h">
  <div class="wrap">
    <div class="section-head center"><span class="eyebrow">Founding member pricing, available at launch</span><h2 id="price-h">Start free. Upgrade when you’re ready.</h2><p class="muted">Cancel anytime.</p></div>
    <div class="price-grid">
      <article class="price"><h3>Free</h3><p class="muted">Perfect for getting started.</p><div class="amount">$0</div><ul class="check"><li>1 scheduled check-in per day</li><li>1 trusted contact</li><li>“I’m OK” notifications</li><li>Check-in reminders</li></ul><a class="btn btn-ghost" href="#notify" aria-disabled="true">Available at launch</a></article>
      <article class="price featured"><span class="tag">Popular</span><h3>Plus</h3><p class="muted">Enhanced protection and flexibility.</p><div class="amount">$5.99 <small>/ month</small></div><p class="note">or $59.99 / year</p><ul class="check"><li>Unlimited check-ins</li><li>Secure Safety Pages, event details &amp; photos</li><li>SMS message templates</li><li>Ad-free</li></ul><a class="btn btn-primary" href="#notify" aria-disabled="true">Available at launch</a></article>
      <article class="price"><h3>Family</h3><p class="muted">Everything in Plus for up to six family members.</p><div class="amount">$12.99 <small>/ month</small></div><p class="note">or $129.99 / year</p><ul class="check"><li>Up to 6 individual accounts</li><li>Family circle management</li><li>Each member has their own login and settings</li></ul><a class="btn btn-ghost" href="#notify" aria-disabled="true">Available at launch</a></article>
    </div>
    <details class="faq" style="margin-top:28px;max-width:none"><summary style="list-style:none" class="sr-none"></summary></details>
    <h3 style="margin:36px 0 12px">Compare plans</h3>
    <div class="table-wrap"><table class="compare"><caption class="sr-only">safeCircl plan comparison</caption><thead><tr><th scope="col">Feature</th><th scope="col">Free</th><th scope="col">Plus</th><th scope="col">Family</th></tr></thead><tbody>{table}</tbody></table></div>
    <p class="note" style="margin-top:10px">* See the note above about the trusted-contact limit. Prices are from safecircl.com. An older page there (<code>/landing</code>) shows different prices ($4.99 and $9.99), so confirm before launch.</p>
    <div id="notify" class="placeholder" style="margin-top:20px">No launch sign-up exists yet (safecircl.com’s store buttons point to “#”). Add a waitlist form or the store links here when the app is live. Until then, interested people can email <a href="mailto:information@safecircl.com">information@safecircl.com</a>.</div>
  </div>
</section>

<section class="alt" aria-labelledby="ktmw-h">
  <div class="wrap">
    <div class="grid cols-2" style="align-items:center">
      <div><span class="eyebrow">Part of KeysToMyWishes</span><h2 id="ktmw-h">Daily reassurance today. Your wishes protected for tomorrow.</h2><p class="muted">safeCircl comes from the team behind KeysToMyWishes, built on over 40 years of software development experience. KeysToMyWishes uses the same check-in idea to protect your documents and final wishes and release them only to the people you choose.</p><div class="btn-row"><a class="btn btn-primary" href="{SIGNUP}">Try KeysToMyWishes free for 14 days</a><a class="btn btn-ghost" href="{R}index.html#how">How KeysToMyWishes works</a></div></div>
      <img src="{R}assets/img/organizer-promo.webp" alt="A woman reading the KeysToMyWishes Personal Affairs Organizer on a park bench" width="900" height="900" loading="lazy" style="border-radius:var(--radius);width:100%;max-width:440px;margin:0 auto">
    </div>
  </div>
</section>

<section id="faq" aria-labelledby="faq-h">
  <div class="wrap">
    <div class="section-head center"><span class="eyebrow">FAQ</span><h2 id="faq-h">Questions, answered.</h2></div>
    <div class="faq">
{faq([
 ("What is the difference between “I’m OK” and “Check-In”?","<p>“I’m OK” sends a message to your trusted contacts at any time. A Check-In confirms a previously scheduled check-in, so no missed check-in notification is sent.</p>"),
 ("What happens if I miss a scheduled check-in?","<p>If you don’t respond to your check-in reminders, safeCircl can automatically notify your trusted contacts based on your settings. Plus and Family users can also share event details through a Secure Safety Page.</p>"),
 ("Does safeCircl track my location?","<p>Only when you choose to enable location services and grant permission. You stay in control of location sharing at all times.</p>"),
 ("Do my trusted contacts need the app?","<p>No. They can get SMS and email notifications without installing safeCircl, though the app gives the best experience.</p>"),
 ("Can I use safeCircl before a first date or meeting someone new?","<p>Yes. Schedule a check-in for later that evening and add meeting details, notes, locations and photos to a Secure Safety Page. If you don’t check in, your trusted contacts can be notified and given access to what you chose to share.</p>"),
 ("Can multiple family members use the Family plan?","<p>Yes. It supports up to six individual users, each with their own login, profile and settings.</p>"),
 ("What devices are supported?","<p>safeCircl is designed for iPhone and Android. Availability may vary by platform and release schedule.</p>"),
 ("Does safeCircl replace 911?","<p>No. safeCircl helps you stay connected through trusted communication. In an emergency, always contact local emergency services directly.</p>"),
])}
    </div>
    <p class="disclaimer" style="max-width:820px;margin:24px auto 0">safeCircl is not an emergency service. In an emergency, call 911 or your local emergency number.</p>
  </div>
</section>

<section class="final">
  <div class="wrap"><div class="box">
    <h2>The easiest way to let loved ones know you’re safe.</h2>
    <p class="muted">Questions about organizations, memberships or partnerships? Reach the team anytime.</p>
    <div class="btn-row"><a class="btn btn-primary" href="mailto:information@safecircl.com">Email information@safecircl.com</a><a class="btn btn-ghost" href="tel:+17477740966">Call 747-774-0966</a></div>
  </div></div>
</section>
</main>
'''+foot(R)
sc=sc.replace('<details class="faq" style="margin-top:28px;max-width:none"><summary style="list-style:none" class="sr-none"></summary></details>\n','')
open(os.path.join(SITE,'safecircl','index.html'),'w').write(sc)
print('built')
