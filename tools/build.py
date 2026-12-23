"""Builds index.html. python3 tools/build.py"""
import json,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
R=json.load(open('tools/logos.json'))
P=lambda p,x='':f'<path class="{p["c"]}{x}" fill-rule="evenodd" d="{p["d"]}"/>'
def box(ps,m=2):
    x0=min(p['x'] for p in ps)-m;y0=min(p['y'] for p in ps)-m
    return f'{x0} {y0} {max(p["x"]+p["w"] for p in ps)+m-x0} {max(p["y"]+p["h"] for p in ps)+m-y0}'
main=R['main']['p']; MAIN=f'<svg viewBox="{box(main)}" role="img" aria-label="Burger961">'+''.join(P(p) for p in main)+'</svg>'
MAINC=MAIN.replace('class="k"','fill="#000"').replace('class="r"','fill="#c40000"')
blk=[p for p in main if p['c']=='k']; red=[p for p in main if p['c']=='r']
dig=[p for p in red if p['h']>200]; top=min(red,key=lambda p:p['y']); bot=max(red,key=lambda p:p['y'])
WV,EV='97 386 895 318','988 251 446 522'
lt=lambda ps,o:''.join(P(p,' lt').replace('<path',f'<path style="--i:{i+o}"') for i,p in enumerate(ps))
HERO=(f'<svg id="lgW" viewBox="{WV}" aria-hidden="true">{lt(blk,0)}</svg><div class="em"><svg id="lgD" viewBox="{EV}" aria-hidden="true">{lt(dig,6)}</svg>'
 f'<svg id="lgB" viewBox="{EV}" aria-hidden="true"><g class="in l1">{P(bot)}</g></svg><svg id="lgT" viewBox="{EV}" aria-hidden="true"><g class="in l4">{P(top)}</g></svg></div>')
SIDE=f'<svg viewBox="{box(main)}" aria-hidden="true" style="overflow:visible">{"".join(P(p) for p in blk)}<g>{"".join(P(p) for p in dig)}</g><g class="bT">{P(top)}</g><g class="bB">{P(bot)}</g></svg>'
mini=[p for p in main if p['c']=='r']  # the 961 burger from the main logo
MINI=f'<svg viewBox="{box(mini)}" aria-hidden="true">'+''.join(f'<path class="f" fill-rule="evenodd" d="{p["d"]}"/>' for p in mini)+'</svg>'
WA='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.3a7.5 7.5 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.4.3-.4v-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.7 2.6 4.1 3.6 1.5.6 2.1.7 2.8.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.6-.2z"/></svg>'
T=lambda en,ar:f'data-en="{en}" data-ar="{ar}">{en}'
URL='https://burger961.vercel.app/'
BAG='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" d="M5 8h14l-1.2 13H6.2zM9 11V6.5a3 3 0 0 1 6 0V11"/></svg>'
IG='<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/></g><circle cx="17.3" cy="6.7" r="1.4" fill="currentColor"/></svg>'
PIN='<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 21.500s7-6.300 7-11.700a7 7 0 1 0-14 0c0 5.400 7 11.700 7 11.700z"/><circle cx="12" cy="9.700" r="2.500"/></g></svg>'
TEL='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M5 3h4l2 5-2.6 1.7a12 12 0 0 0 5.9 5.9L16 13l5 2v4a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.200A2 2 0 0 1 5 3z"/></svg>'
LINKS=[('index.html','Home','الرئيسية'),('menu.html','Menu','المنيو'),('order.html','Your order','طلبك'),('index.html#visit','Visit us','زورونا')]
def page(name,title,desc,main,cls='',table=False,index=True):
    nav=''.join(f'<a href="{h}"{" aria-current=page class=cur" if h==name else ""} {T(e,a)}</a>' for h,e,a in LINKS if h!='order.html')
    mob=''.join(f'<a href="{h}" style="--i:{i}" {T(e,a)}</a>' for i,(h,e,a) in enumerate(LINKS))
    tools='' if table else f"""<nav>{nav}</nav>"""
    right=f'<button class="lang" id="lang" type="button" aria-label="Switch language">عربي</button>'+('' if table else f"""<a class="cart" id="cart" href="order.html" aria-label="Your order">{BAG}<b id="cn">0</b></a>
<button class="brg" id="brg" type="button" aria-label="Open menu" aria-expanded="false"><svg viewBox="0 0 32 28" aria-hidden="true"><path class="t" d="M2 11C2 4.500 8 1 16 1s14 3.500 14 10z"/><rect class="m" x="1" y="13.500" width="30" height="5" rx="2.500"/><path class="b" d="M2 21h28v1.500a4.500 4.500 0 0 1-4.500 4.500h-19A4.500 4.500 0 0 1 2 22.500z"/></svg></button>""")
    foot='' if table else f"""<footer class="bun" id="visit"><h2 class="rv" {T("Hungry now?","جوعان هلّق؟")}</h2>
<div class="g"><div class="rv"><span class="st" data-st><i></i><span></span></span><p style="margin-top:6px" data-hours></p><p {T("Pickup or delivery.","استلام أو توصيل.")}</p><p class="dl" data-lv-delivery hidden></p><div class="ctas"><a class="btn shine" href="menu.html"><span {T("Start your order","ابدأ طلبك")}</span></a></div></div>
<ul class="rv" style="--i:1"><li><a data-map target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=Borj+Abi+Haidar+Beirut">{PIN}<span></span></a></li><li><a data-tel href="tel:+9613005090">{TEL}<span data-phonetxt dir="ltr">03 005 090</span></a></li><li><a data-wa target="_blank" rel="noopener" href="https://wa.me/9613005090">{WA}<span>WhatsApp</span></a></li><li><a data-ig href="https://www.instagram.com/kaftawook/" target="_blank" rel="noopener">{IG}<span dir="ltr">@kaftawook</span></a></li></ul></div>
<div class="fl"><a href="menu.html" {T("Full menu","المنيو كامل")}</a><a href="order.html" {T("Your order","طلبك")}</a><a href="inhousemenu.html" {T("Table menu","منيو الطاولة")}</a><a class="by" href="https://yalawebsite.com" target="_blank" rel="noopener" {T("Website by Yalla Website","الموقع من Yalla Website")}</a></div></footer>
<div class="dock" id="dock"><a class="btn" id="bar" href="menu.html"></a><a class="wa" data-wa target="_blank" rel="noopener" href="https://wa.me/9613005090" aria-label="WhatsApp">{WA}</a></div>
<div class="mob" id="mob" hidden><nav>{mob}</nav><p class="st" data-st><i></i><span></span></p></div>"""
    h=f"""<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="claude:search" content="{desc}">
{'' if index else '<meta name="robots" content="noindex">'}
<meta name="theme-color" content="{'#fec502' if cls=='p-home' else '#0c0a08'}">
<link rel="canonical" href="{URL}{'' if name=='index.html' else name}">
<meta property="og:type" content="website"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{URL}{'' if name=='index.html' else name}"><meta property="og:image" content="{URL}img/og.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="img/icon.svg" type="image/svg+xml">
<link rel="preload" href="fonts/mona-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/site.css?v=5">
<script>(function(h){{try{{if(localStorage.getItem('b961-lang')==='ar'){{h.lang='ar';h.dir='rtl'}}if(sessionStorage.getItem('b961-bite')){{h.classList.add('bt')}}}}catch(e){{}}}})(document.documentElement)</script>
{LD if name=='index.html' else ''}
</head>
<body class="{cls}">
<a class="skip" href="#main" {T("Skip to content","روح عالمحتوى")}</a>
<div class="annc" data-lv-annc hidden></div>
<header class="hd" id="hd"><a class="logo" href="index.html" aria-label="Burger961">{MAIN}</a><span class="sp"></span>{tools}{right}</header>
<div class="shut" data-lv-closed hidden></div>
<main id="main">{main}</main>
{foot}
<div class="bite" id="bite" aria-hidden="true"><b></b><b></b><img src="img/logo.svg" alt=""></div>
<div class="sr" id="say" role="status" aria-live="polite"></div>
<script src="js/data.js?v=5"></script>
<script src="js/live.js?v=5" data-site="burger961"></script>
<script src="js/app.js?v=5"></script>
</body></html>"""
    open(name,'w').write(h)
LD='<script type="application/ld+json">'+json.dumps({"@context":"https://schema.org","@type":"FastFoodRestaurant","name":"Burger961","alternateName":"Kaftawook","servesCuisine":["Burgers","Lebanese"],"address":{"@type":"PostalAddress","streetAddress":"Near Al Ajina Al Zahabiya bakery","addressLocality":"Borj Abi Haidar, Beirut","addressCountry":"LB"},"telephone":"+9613005090","url":URL,"image":URL+"img/og.jpg","menu":URL+"menu.html","priceRange":"$","openingHours":"Mo-Su 13:00-23:00","sameAs":["https://www.instagram.com/kaftawook/"]})+'</script>'

page('index.html','Burger961 | Burgers, tawook and kafta in Borj Abi Haidar, Beirut','Burger961, formerly Kaftawook, in Borj Abi Haidar, Beirut: burgers from 360,000 LBP, tawook, kafta and platters. Open every day from 1 PM to 11 PM. Order on WhatsApp.',f"""
<section class="hero" id="hero"><div class="stage">
<div class="lg" id="lg">{HERO}</div>
<div class="copy" id="copy"><h1 {T("Burgers, tawook and kafta.","برغر، طاووق وكفتة.")}</h1>
<p><span data-from="burgers" data-pre-en="Burgers from " data-pre-ar="البرغر من "></span><br><span data-hours></span><br><span {T("Borj Abi Haidar, Beirut","برج أبي حيدر، بيروت")}</span></p>
<div class="ctas"><a class="btn dk shine" href="menu.html"><span {T("Start your order","ابدأ طلبك")}</span></a><a class="btn line" href="#burgers"><span {T("See burgers","شوف البرغر")}</span></a></div></div>
</div></section>
<section class="blk" id="burgers"><div class="top"><h2 class="rv" {T("Pick your burger","نقّي برغرك")}</h2><div class="arrows"><button type="button" id="pv" aria-label="Previous"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></svg></button><button type="button" id="nx" aria-label="Next"><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></svg></button></div></div>
<div class="rail" id="rail"></div>
<a class="btn all" href="menu.html"><span {T("See the full menu","شوف المنيو كامل")}</span></a>
</section>
<section class="ofs" data-lv-offers hidden><h2 class="rv" {T("Offers right now","عروض هلّق")}</h2><div class="ofl" data-lv-list></div></section>
<section class="feast" id="feast"></section>
<section class="cats"><h2 class="rv" {T("Not in a burger mood?","مش عبالك برغر؟")}</h2><div class="tiles" id="tiles"></div></section>
<section class="reb"><div class="rv"><h2 {T("Kaftawook is now Burger961.","كفتاووك صار Burger961.")}</h2><p {T("New name, new look. You can still order your tawook and kafta sandwiches here.","اسم جديد وشكل جديد. وبعدك فيك تطلب سندويش الطاووق والكفتة من هون.")}</p><a class="lnk" data-ig href="https://www.instagram.com/kaftawook/" target="_blank" rel="noopener">{IG}<span {T("Follow us on Instagram","تابعونا عإنستغرام")}</span></a></div><div class="side" id="side">{SIDE}</div></section>
""",'p-home')

page('menu.html','Menu and prices | Burger961','The full Burger961 menu with photos and prices in LBP and USD: burgers, tawook, kafta, sandwiches, platters, diet sandwiches, fries and drinks.',f"""
<div class="mt"><h1 {T("Menu","المنيو")}</h1><p {T("Tap add, then send your order on WhatsApp. Prices in LBP, with the dollar price next to them.","كبّس زيد وابعت طلبك عالواتساب. الأسعار بالليرة وحدّا السعر بالدولار.")}</p>
<label class="find"><svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/></g></svg><input id="q" type="search" autocomplete="off" data-ph-en="Search the menu" data-ph-ar="فتّش بالمنيو" aria-label="Search the menu"></label></div>
<div class="tabs" id="tabs"><div></div></div>
<div class="list" id="list"></div>
<p class="none" id="none" hidden {T("Nothing found. Try another word.","ما لقينا شي. جرّب كلمة تانية.")}</p>
""",'p-menu')

page('order.html','Your order | Burger961','Check your Burger961 order and send it on WhatsApp. Pickup or delivery.',f"""
<div class="mt"><h1 {T("Your order","طلبك")}</h1></div>
<div class="empty" id="empty" hidden><p {T("Nothing here yet.","بعد ما في شي هون.")}</p><a class="btn" href="menu.html"><span {T("Pick something from the menu","نقّي شي من المنيو")}</span></a></div>
<form class="ord" id="oform" novalidate>
<div class="tk"><div id="lines"></div><div class="more" id="more"></div>
<div class="tot"><span {T("Total","المجموع")}</span><b id="total"></b></div><p class="sm" id="tnote"></p></div>
<div class="fm"><h2 {T("Pickup or delivery","استلام أو توصيل")}</h2>
<div class="seg"><label><input type="radio" name="t" value="pickup" checked><span {T("Pickup","استلام")}</span></label><label><input type="radio" name="t" value="delivery"><span {T("Delivery","توصيل")}</span></label></div>
<p class="sm" id="dn" hidden {T("We confirm your area and the delivery fee on WhatsApp.","منأكّدلك المنطقة وكلفة التوصيل عالواتساب.")}</p>
<label class="fd"><span {T("Your name","اسمك")}</span><input name="n" autocomplete="name"></label>
<label class="fd" id="af" hidden><span {T("Address","العنوان")}</span><input name="a" autocomplete="street-address" data-ph-en="Area, street, building, floor" data-ph-ar="المنطقة، الشارع، البناية، الطابق"></label>
<label class="fd"><span {T("Notes (optional)","ملاحظات (إذا بدّك)")}</span><textarea name="o" rows="3" data-ph-en="No pickles, extra toum..." data-ph-ar="بلا كبيس، توم زيادة..."></textarea></label>
<p class="err" id="err" role="alert"></p>
<button class="btn send" type="submit">{WA}<span {T("Send order on WhatsApp","ابعت الطلب عالواتساب")}</span></button>
<p class="sm" {T("WhatsApp opens with your order written. Pay cash when you get it.","الواتساب بيفتح والطلب مكتوب. الدفع كاش عند الاستلام.")}</p><p class="sm" id="clo"></p></div>
</form>
""",'p-order',index=False)

page('inhousemenu.html','Table menu | Burger961','Burger961 table menu.',f"""<h1 class="sr" {T("Table menu","منيو الطاولة")}</h1><div class="tbl" id="tbl"></div>""",'p-table',table=True,index=False)
x=box(mini,70).split(); 
open('img/icon.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x[0]} {x[1]} {x[2]} {x[3]}"><rect x="{x[0]}" y="{x[1]}" width="{x[2]}" height="{x[3]}" rx="0" fill="#fec502"/>'+''.join(f'<path fill="#c40000" fill-rule="evenodd" d="{p["d"]}"/>' for p in mini)+'</svg>')

open('img/logo.svg','w').write(MAINC.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ',1))
print('built')
