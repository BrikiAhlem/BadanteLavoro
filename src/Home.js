import { useEffect, useState } from "react";

/* ─────────────────────────────────────────────
   ALL STYLES
───────────────────────────────────────────── */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700;9..144,800&family=DM+Sans:wght@400;500;600;700&display=swap');

:root{
  --ink:#1d2b2f;
  --ink-soft:#56666b;
  --teal:#1f6f78;
  --teal-d:#14464d;
  --sage:#9cc9b4;
  --sage-l:#e8f3ed;
  --sand:#fcf8f1;
  --sand-d:#f3e8d6;
  --terra:#d9825b;
  --gold:#eab04c;
  --rose:#f5d2c6;
  --white:#ffffff;
  --r:26px;
  --shadow:0 24px 50px -26px rgba(20,70,77,0.4);
}

*{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;scroll-padding-top:84px;-webkit-text-size-adjust:100%;}
body{font-family:'DM Sans',sans-serif;background:var(--sand);color:var(--ink);overflow-x:hidden;-webkit-font-smoothing:antialiased;}
img{max-width:100%;height:auto;}
a{color:inherit;}
.serif{font-family:'Fraunces',serif;}

@keyframes floaty{0%,100%{transform:translateY(0);}50%{transform:translateY(-12px);}}
@keyframes blobMove{0%,100%{transform:translate(0,0) scale(1);}50%{transform:translate(30px,-24px) scale(1.08);}}
@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
@keyframes pop{0%{opacity:0;transform:scale(0.85);}100%{opacity:1;transform:scale(1);}}
@keyframes ping{70%{box-shadow:0 0 0 10px rgba(82,196,140,0);}100%{box-shadow:0 0 0 0 rgba(82,196,140,0);}}
@keyframes heartbeat{0%,100%{transform:scale(1);}14%{transform:scale(1.18);}28%{transform:scale(1);}42%{transform:scale(1.12);}70%{transform:scale(1);}}
@keyframes dash{to{background-position:24px 0;}}

/* ── PROGRESS ── */
.progress{
  position:fixed;top:0;left:0;height:4px;z-index:400;border-radius:0 4px 4px 0;
  background:linear-gradient(90deg,var(--teal),var(--sage),var(--gold),var(--terra));
  transition:width 0.1s linear;
}

/* ── NAV ── */
nav{
  position:fixed;top:0;left:0;right:0;z-index:300;height:74px;
  transition:height 0.3s,background 0.3s,box-shadow 0.3s;
}
nav.scrolled{
  height:62px;background:rgba(252,248,241,0.82);
  backdrop-filter:blur(16px) saturate(160%);-webkit-backdrop-filter:blur(16px) saturate(160%);
  box-shadow:0 10px 30px -18px rgba(20,70,77,0.4);
}
.nav-inner{
  max-width:1120px;height:100%;margin:0 auto;padding:0 24px;
  display:flex;align-items:center;justify-content:space-between;position:relative;
}
.nav-logo{font-family:'Fraunces',serif;font-weight:800;font-size:24px;color:var(--teal-d);display:flex;align-items:center;gap:10px;text-decoration:none;}
.nav-logo .heart{display:inline-flex;width:34px;height:34px;border-radius:12px;align-items:center;justify-content:center;font-size:17px;background:linear-gradient(135deg,var(--terra),var(--gold));animation:heartbeat 2.6s ease-in-out infinite;}
.nav-links{display:flex;align-items:center;gap:4px;}
.nav-links a{
  text-decoration:none;font-size:14.5px;font-weight:600;color:var(--ink-soft);
  padding:9px 15px;border-radius:30px;transition:background 0.25s,color 0.25s;
}
.nav-links a:hover{background:var(--sage-l);color:var(--teal);}
.nav-links a.cta{background:var(--teal);color:white;margin-left:8px;}
.nav-links a.cta:hover{background:var(--teal-d);}
.burger{display:none;}

/* ── BUTTONS ── */
.btn{
  display:inline-flex;align-items:center;justify-content:center;gap:10px;
  padding:15px 26px;border-radius:40px;font-size:15px;font-weight:700;
  text-decoration:none;border:none;cursor:pointer;
  transition:transform 0.25s cubic-bezier(.3,1.5,.6,1),box-shadow 0.25s,background 0.25s;
}
.btn-primary{background:var(--teal);color:white;box-shadow:0 16px 30px -12px rgba(31,111,120,0.7);}
.btn-wa{background:#25d366;color:white;box-shadow:0 16px 30px -12px rgba(37,211,102,0.6);}
.btn-ghost{background:white;color:var(--teal-d);border:1.5px solid var(--sand-d);}
@media(hover:hover){
  .btn:hover{transform:translateY(-4px);}
  .btn-primary:hover{background:var(--teal-d);}
}

/* ── REVEAL ── */
.reveal{opacity:0;transform:translateY(34px);transition:opacity 0.8s cubic-bezier(.2,.8,.2,1),transform 0.8s cubic-bezier(.2,.8,.2,1);transition-delay:var(--d,0s);}
.reveal.in{opacity:1;transform:none;}

/* ── HERO ── */
.hero{
  position:relative;overflow:hidden;min-height:100vh;display:flex;align-items:center;
  padding:120px 24px 80px;
  background:
    radial-gradient(900px circle at 85% 10%,rgba(156,201,180,0.45),transparent 60%),
    radial-gradient(700px circle at 5% 90%,rgba(245,210,198,0.6),transparent 60%),
    var(--sand);
}
@supports (min-height:100svh){.hero{min-height:100svh;}}
.hero-orb{position:absolute;border-radius:50%;filter:blur(60px);pointer-events:none;animation:blobMove 16s ease-in-out infinite;}
.ho1{width:280px;height:280px;background:rgba(234,176,76,0.28);top:14%;left:42%;}
.ho2{width:240px;height:240px;background:rgba(31,111,120,0.18);bottom:6%;left:-60px;animation-delay:-6s;}
.hero-inner{
  position:relative;max-width:1120px;margin:0 auto;width:100%;
  display:grid;grid-template-columns:1.05fr 0.95fr;gap:56px;align-items:center;
}
.pill{
  display:inline-flex;align-items:center;gap:10px;padding:8px 18px 8px 10px;border-radius:40px;
  background:white;border:1px solid var(--sand-d);font-size:13px;font-weight:700;color:var(--teal-d);
  margin-bottom:22px;box-shadow:0 10px 24px -14px rgba(20,70,77,0.35);
}
.pill .live{width:22px;height:22px;border-radius:50%;background:rgba(82,196,140,0.2);display:flex;align-items:center;justify-content:center;}
.pill .live::after{content:'';width:10px;height:10px;border-radius:50%;background:#52c48c;box-shadow:0 0 0 0 rgba(82,196,140,0.7);animation:ping 1.8s infinite;}
.eyebrow{font-size:16px;font-weight:700;color:var(--terra);margin-bottom:10px;}
.hero h1{
  font-family:'Fraunces',serif;font-weight:800;font-size:clamp(36px,5.2vw,62px);
  line-height:1.05;letter-spacing:-1.5px;color:var(--teal-d);margin-bottom:20px;
}
.hero h1 em{
  font-style:normal;position:relative;white-space:nowrap;color:var(--terra);
}
.hero h1 em::after{
  content:'';position:absolute;left:0;right:0;bottom:2px;height:10px;z-index:-1;border-radius:8px;background:rgba(234,176,76,0.45);
}
.hero-sub{font-size:18px;line-height:1.75;color:var(--ink-soft);max-width:520px;margin-bottom:28px;}
.hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:28px;}
.trust{display:flex;flex-wrap:wrap;gap:10px;}
.trust span{
  display:inline-flex;align-items:center;gap:8px;font-size:13.5px;font-weight:700;color:var(--teal-d);
  background:var(--sage-l);padding:9px 16px;border-radius:30px;
}

.hero-visual{position:relative;display:flex;justify-content:center;}
.photo-stage{position:relative;width:min(380px,80vw);aspect-ratio:4/5;}
.photo-back{
  position:absolute;inset:-4% -12% 8% 14%;border-radius:200px 200px 40px 40px;
  background:linear-gradient(160deg,var(--sage),var(--teal));opacity:0.9;transform:rotate(6deg);
}
.photo-dots{
  position:absolute;left:-34px;bottom:-26px;width:130px;height:130px;
  background-image:radial-gradient(var(--terra) 2.5px,transparent 3px);background-size:18px 18px;opacity:0.55;
}
.profile-photo,.photo-fallback{
  position:absolute;inset:0;width:100%;height:100%;border-radius:200px 200px 36px 36px;
  border:7px solid white;box-shadow:var(--shadow);object-position:center 20%;
}
.profile-photo{object-fit:cover;}
.photo-fallback{display:flex;align-items:center;justify-content:center;font-size:110px;background:linear-gradient(160deg,var(--rose),var(--sand-d));}
.fcard{
  position:absolute;display:flex;align-items:center;gap:12px;padding:13px 18px;border-radius:20px;
  background:rgba(255,255,255,0.92);backdrop-filter:blur(10px);border:1px solid white;
  box-shadow:0 20px 40px -18px rgba(20,70,77,0.5);font-size:13.5px;font-weight:700;white-space:nowrap;
  animation:floaty 5s ease-in-out infinite;z-index:3;
}
.fcard small{display:block;font-size:11.5px;color:var(--ink-soft);font-weight:500;}
.fcard .ico{width:38px;height:38px;border-radius:13px;display:flex;align-items:center;justify-content:center;font-size:19px;}
.fc1{left:-36px;bottom:44px;}
.fc1 .ico{background:var(--sage-l);}
.fc2{right:-28px;top:34px;animation-delay:-2.2s;}
.fc2 .ico{background:var(--rose);}

/* ── VALUES STRIP ── */
.strip{background:var(--teal-d);color:white;padding:22px 24px;position:relative;z-index:2;}
.strip-inner{max-width:1120px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);gap:16px;}
.strip-item{display:flex;align-items:center;justify-content:center;gap:12px;font-family:'Fraunces',serif;font-weight:700;font-size:19px;}
.strip-item i{font-style:normal;font-size:24px;}

/* ── SECTIONS ── */
.sec{padding:100px 24px;position:relative;}
.sec-inner{max-width:1120px;margin:0 auto;}
.sec-head{max-width:640px;margin-bottom:50px;}
.sec-head.center{text-align:center;margin-left:auto;margin-right:auto;}
.sec-badge{
  display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:700;letter-spacing:1.6px;
  text-transform:uppercase;padding:8px 16px;border-radius:30px;margin-bottom:16px;
  background:var(--sage-l);color:var(--teal);
}
.sec-title{font-family:'Fraunces',serif;font-weight:800;font-size:clamp(30px,4.4vw,46px);line-height:1.1;letter-spacing:-1px;color:var(--teal-d);margin-bottom:14px;}
.sec-sub{font-size:17px;line-height:1.8;color:var(--ink-soft);}

/* ── ABOUT ── */
.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;}
.about-card{
  background:white;border:1px solid var(--sand-d);border-radius:var(--r);padding:30px 28px;
  display:flex;gap:20px;align-items:flex-start;box-shadow:0 12px 30px -22px rgba(20,70,77,0.35);
  transition:transform 0.35s,box-shadow 0.35s;
}
.about-card .ic{
  flex-shrink:0;width:58px;height:58px;border-radius:19px;display:flex;align-items:center;justify-content:center;font-size:28px;
}
.ab1 .ic{background:var(--sage-l);}
.ab2 .ic{background:var(--rose);}
.ab3 .ic{background:#fbebc6;}
.ab4 .ic{background:#d9ecf0;}
.about-card h3{font-family:'Fraunces',serif;font-size:21px;font-weight:700;color:var(--teal-d);margin-bottom:8px;}
.about-card p{font-size:15px;line-height:1.75;color:var(--ink-soft);}
@media(hover:hover){.about-card:hover{transform:translateY(-6px);box-shadow:0 28px 50px -24px rgba(20,70,77,0.45);}}

.quote-card{
  margin-top:20px;border-radius:var(--r);padding:44px 40px;position:relative;overflow:hidden;text-align:center;
  background:linear-gradient(135deg,var(--teal),var(--teal-d));color:white;
}
.quote-card::before{content:'“';position:absolute;top:-30px;left:24px;font-family:'Fraunces',serif;font-size:190px;line-height:1;color:rgba(255,255,255,0.1);}
.quote-card p{position:relative;font-family:'Fraunces',serif;font-weight:700;font-size:clamp(22px,3vw,32px);line-height:1.35;max-width:760px;margin:0 auto 12px;}
.quote-card span{position:relative;font-size:16px;opacity:0.85;}

/* ── SERVICES ── */
.services{background:linear-gradient(180deg,var(--sand),var(--sage-l));}
.svc-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;}
.svc{
  position:relative;overflow:hidden;background:white;border-radius:var(--r);padding:32px 28px;
  border:1px solid rgba(255,255,255,0.9);box-shadow:var(--shadow);
  transition:transform 0.4s cubic-bezier(.3,1.4,.5,1);
}
.svc::after{content:'';position:absolute;left:0;right:0;bottom:0;height:5px;background:var(--bar);transform:scaleX(0.2);transform-origin:left;transition:transform 0.5s;}
@media(hover:hover){.svc:hover{transform:translateY(-8px);}.svc:hover::after{transform:scaleX(1);}}
.svc .ic{width:64px;height:64px;border-radius:21px;display:flex;align-items:center;justify-content:center;font-size:32px;margin-bottom:20px;background:var(--tint);}
.svc h3{font-family:'Fraunces',serif;font-size:21px;font-weight:700;color:var(--teal-d);margin-bottom:10px;}
.svc p{font-size:15px;line-height:1.75;color:var(--ink-soft);}
.s1{--bar:var(--teal);--tint:#d9ecf0;}
.s2{--bar:var(--terra);--tint:var(--rose);}
.s3{--bar:var(--gold);--tint:#fbebc6;}
.s4{--bar:var(--sage);--tint:var(--sage-l);}
.s5{--bar:var(--teal);--tint:#d9ecf0;}
.s6{--bar:var(--terra);--tint:var(--rose);}

/* ── STEPS ── */
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;position:relative;}
.steps::before{
  content:'';position:absolute;top:36px;left:16%;right:16%;height:3px;
  background-image:linear-gradient(90deg,var(--sage) 50%,transparent 50%);background-size:24px 3px;animation:dash 1.2s linear infinite;
}
.step{text-align:center;position:relative;}
.step .num{
  width:74px;height:74px;border-radius:50%;margin:0 auto 22px;display:flex;align-items:center;justify-content:center;
  font-family:'Fraunces',serif;font-weight:800;font-size:30px;color:white;position:relative;
  background:linear-gradient(135deg,var(--teal),var(--sage));box-shadow:0 18px 30px -14px rgba(31,111,120,0.8);border:5px solid var(--sand);
}
.step h3{font-family:'Fraunces',serif;font-size:22px;font-weight:700;color:var(--teal-d);margin-bottom:10px;}
.step p{font-size:15px;line-height:1.75;color:var(--ink-soft);max-width:320px;margin:0 auto;}

/* ── GALLERY ── */
.gallery{background:white;}
.gallery-grid{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:230px;gap:16px;}
.g-item{
  position:relative;border-radius:24px;overflow:hidden;cursor:zoom-in;background:var(--sage-l);
  box-shadow:0 14px 30px -20px rgba(20,70,77,0.5);
  transition:transform 0.4s cubic-bezier(.3,1.4,.5,1);
}
.g-item:nth-child(1){grid-row:span 2;}
.g-item:nth-child(6){grid-column:span 3;}
.g-img{width:100%;height:100%;object-fit:cover;display:block;transition:transform 0.7s;}
@media(hover:hover){.g-item:hover{transform:translateY(-5px);}.g-item:hover .g-img{transform:scale(1.08);}}
.g-cap{
  position:absolute;left:12px;right:12px;bottom:12px;padding:10px 16px;border-radius:16px;
  background:rgba(255,255,255,0.9);backdrop-filter:blur(10px);font-size:13.5px;font-weight:700;color:var(--teal-d);
}
.g-ph{
  width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;
  font-size:14px;font-weight:700;color:var(--teal-d);text-align:center;padding:12px;
}
.g-ph .g-icon{font-size:54px;animation:floaty 4s ease-in-out infinite;}
.gp1{background:linear-gradient(135deg,#cfe8dc,#9cc9b4);}
.gp2{background:linear-gradient(135deg,#fbebc6,#f4cf86);}
.gp3{background:linear-gradient(135deg,#f9dcd1,#eeb09b);}
.gp4{background:linear-gradient(135deg,#d9ecf0,#a6d0d8);}
.gp5{background:linear-gradient(135deg,#dcefd2,#b3d79f);}
.gp6{background:linear-gradient(135deg,#f6e0ea,#e8b9cd);}

/* ── TECH / STUDENT ── */
.tech-box{
  position:relative;overflow:hidden;border-radius:44px;padding:64px 56px;color:white;
  background:radial-gradient(circle at 12% 12%,rgba(156,201,180,0.35),transparent 50%),linear-gradient(135deg,var(--teal-d),var(--teal));
  box-shadow:0 40px 80px -40px rgba(20,70,77,0.9);
}
.tech-inner{display:flex;align-items:center;gap:56px;flex-wrap:wrap;}
.tech-visual{
  flex-shrink:0;width:230px;height:230px;border-radius:48px;display:flex;align-items:center;justify-content:center;font-size:96px;
  background:linear-gradient(135deg,var(--gold),var(--terra));transform:rotate(-5deg);animation:floaty 6s ease-in-out infinite;
  box-shadow:0 30px 60px -24px rgba(0,0,0,0.5);
}
.tech-content{flex:1;min-width:280px;}
.tech-box .sec-badge{background:rgba(255,255,255,0.14);color:#e6f6ee;}
.tech-box .sec-title{color:white;}
.tech-box p.txt{font-size:16px;line-height:1.85;color:rgba(255,255,255,0.82);margin-bottom:14px;}
.tech-box p.txt strong{color:white;}
.chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px;}
.chip{font-size:13px;font-weight:700;padding:9px 18px;border-radius:30px;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.2);}

/* ── CONTACT ── */
.contact-card{
  max-width:860px;margin:0 auto;text-align:center;border-radius:44px;padding:64px 36px;
  background:linear-gradient(160deg,white,var(--sand-d));border:1px solid var(--sand-d);box-shadow:var(--shadow);
}
.contact-card h2{font-family:'Fraunces',serif;font-weight:800;font-size:clamp(28px,4.4vw,46px);line-height:1.12;letter-spacing:-1px;color:var(--teal-d);margin-bottom:14px;}
.contact-card h2 em{font-style:normal;color:var(--terra);}
.contact-card .sub{font-size:17px;line-height:1.75;color:var(--ink-soft);max-width:520px;margin:0 auto 30px;}
.contact-actions{display:flex;justify-content:center;flex-wrap:wrap;gap:12px;margin-bottom:22px;}
.avail{display:inline-flex;align-items:center;gap:10px;font-size:14px;font-weight:700;color:var(--teal);background:var(--sage-l);padding:10px 20px;border-radius:30px;}

/* ── FOOTER ── */
footer{background:var(--teal-d);color:white;text-align:center;padding:48px 24px 44px;}
.f-name{font-family:'Fraunces',serif;font-weight:800;font-size:28px;margin-bottom:14px;}
.f-links{display:flex;justify-content:center;flex-wrap:wrap;gap:24px;margin-bottom:16px;}
.f-links a{color:rgba(255,255,255,0.75);text-decoration:none;font-size:14px;font-weight:600;transition:color 0.25s;}
.f-links a:hover{color:var(--gold);}
.f-copy{font-size:12.5px;color:rgba(255,255,255,0.45);}

/* ── LIGHTBOX ── */
.lightbox{
  position:fixed;inset:0;z-index:500;display:flex;flex-direction:column;align-items:center;justify-content:center;
  background:rgba(14,40,44,0.86);backdrop-filter:blur(10px);padding:24px;cursor:zoom-out;animation:fadeIn 0.25s;
}
.lightbox img{max-width:min(940px,100%);max-height:80vh;border-radius:22px;border:6px solid white;box-shadow:0 40px 100px rgba(0,0,0,0.5);animation:pop 0.35s cubic-bezier(.3,1.4,.5,1);}
.lightbox p{color:white;font-weight:700;margin-top:16px;font-size:15px;}
.lightbox button{position:absolute;top:22px;right:22px;width:44px;height:44px;border-radius:50%;border:none;background:white;font-size:18px;font-weight:700;cursor:pointer;}

/* ── MOBILE CALL BAR ── */
.mobile-bar{display:none;}

@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{animation-duration:0.01ms !important;animation-iteration-count:1 !important;transition-duration:0.01ms !important;scroll-behavior:auto !important;}
}

/* ── TABLETTE ── */
@media(max-width:960px){
  .hero-inner{grid-template-columns:1fr;gap:64px;text-align:center;}
  .hero-sub{margin-left:auto;margin-right:auto;}
  .hero-actions,.trust{justify-content:center;}
  .hero-visual{order:-1;}
  .svc-grid{grid-template-columns:1fr 1fr;}
  .strip-inner{grid-template-columns:1fr 1fr;row-gap:14px;}
}

/* ── TÉLÉPHONE ── */
@media(max-width:700px){
  nav{height:62px;}
  .nav-inner{padding:0 16px;}
  .nav-logo{font-size:21px;}
  .burger{
    display:flex;flex-direction:column;justify-content:center;gap:5px;width:44px;height:44px;padding:11px;
    border:none;border-radius:14px;background:var(--sage-l);cursor:pointer;
  }
  .burger span{display:block;height:3px;border-radius:3px;background:var(--teal-d);transition:transform 0.3s,opacity 0.3s;}
  .burger.open span:nth-child(1){transform:translateY(8px) rotate(45deg);}
  .burger.open span:nth-child(2){opacity:0;}
  .burger.open span:nth-child(3){transform:translateY(-8px) rotate(-45deg);}
  .nav-links{
    position:absolute;top:calc(100% + 8px);left:12px;right:12px;flex-direction:column;align-items:stretch;gap:2px;
    padding:12px;border-radius:24px;background:white;border:1px solid var(--sand-d);
    box-shadow:0 24px 50px -20px rgba(20,70,77,0.5);
    opacity:0;transform:translateY(-10px) scale(0.97);pointer-events:none;transition:opacity 0.25s,transform 0.25s;
  }
  .nav-links.open{opacity:1;transform:none;pointer-events:auto;}
  .nav-links a{text-align:center;font-size:16px;padding:14px;}
  .nav-links a.cta{margin:6px 0 0;}

  .hero{min-height:auto;padding:88px 16px 48px;}
  .hero-inner{gap:40px;}
  .hero h1{letter-spacing:-1px;}
  .hero h1 em{white-space:normal;}
  .hero-sub{font-size:16px;line-height:1.65;margin-bottom:22px;}
  .hero-actions .btn{width:100%;padding:16px 22px;}
  .hero-orb{display:none;}
  .photo-stage{width:min(270px,70vw);}
  .photo-back{inset:-3% -8% 8% 10%;}
  .photo-dots{display:none;}
  .pill{font-size:12px;margin-bottom:16px;}
  .trust{gap:8px;}
  .trust span{font-size:12.5px;padding:8px 12px;}
  .fc1{left:-8px;bottom:20px;}
  .fc2{right:-8px;top:14px;}
  .fcard{font-size:12px;padding:10px 14px;}
  .fcard .ico{width:32px;height:32px;font-size:16px;}

  .reveal{transform:translateY(20px);}
  .strip-item{font-size:16px;gap:8px;}
  .strip-item i{font-size:20px;}
  .sec{padding:64px 16px;}
  .sec-head{margin-bottom:34px;}
  .sec-sub{font-size:15.5px;}
  .about-grid{grid-template-columns:1fr;gap:14px;}
  .about-card{padding:24px 20px;gap:16px;}
  .quote-card{padding:36px 22px;}
  .svc-grid{grid-template-columns:1fr;gap:14px;}
  .svc{padding:26px 22px;}
  .steps{grid-template-columns:1fr;gap:34px;}
  .steps::before{display:none;}
  .gallery-grid{grid-template-columns:1fr 1fr;grid-auto-rows:170px;gap:10px;}
  .g-item{border-radius:18px;}
  .g-item:nth-child(6){grid-column:span 2;}
  .g-cap{left:8px;right:8px;bottom:8px;padding:7px 10px;font-size:11.5px;border-radius:12px;}
  .g-ph{font-size:12px;}
  .g-ph .g-icon{font-size:38px;}
  .tech-box{padding:40px 22px;border-radius:30px;}
  .tech-inner{flex-direction:column;text-align:center;gap:30px;}
  .tech-visual{width:150px;height:150px;font-size:64px;border-radius:36px;}
  .tech-content{min-width:0;}
  .chips{justify-content:center;}
  .contact-card{padding:42px 20px;border-radius:30px;}
  .contact-actions .btn{width:100%;}
  footer{padding:40px 16px 96px;}
  .f-links{flex-direction:column;gap:12px;}
  .lightbox{padding:12px;}
  .lightbox button{top:12px;right:12px;}

  .mobile-bar{
    display:grid;grid-template-columns:1fr 1fr;gap:10px;position:fixed;left:0;right:0;bottom:0;z-index:250;
    padding:10px 12px calc(10px + env(safe-area-inset-bottom));
    background:rgba(252,248,241,0.92);backdrop-filter:blur(14px);border-top:1px solid var(--sand-d);
  }
  .mobile-bar a{display:flex;align-items:center;justify-content:center;gap:8px;padding:14px;border-radius:30px;font-weight:700;font-size:15px;text-decoration:none;color:white;}
  .mobile-bar .call{background:var(--teal);}
  .mobile-bar .wa{background:#25d366;}
}
@media(max-width:360px){
  .hero h1{font-size:32px;}
  .strip-item{font-size:14px;}
  .fcard{display:none;}
  .gallery-grid{grid-auto-rows:140px;}
}
`;

/* ─── DATI ─── */

const TEL = "+393520295175";
const TEL_LABEL = "+39 3520295175";
const MAIL = "ahlembriki4@gmail.com";
const WA = `https://wa.me/393520295175?text=${encodeURIComponent(
  "Buongiorno Ahlem, vorrei avere informazioni sul servizio di assistenza."
)}`;

const navLinks = [
  ["#about", "Chi sono"],
  ["#servizi", "Servizi"],
  ["#metodo", "Come lavoro"],
  ["#gallery", "Galleria"],
];

const stripItems = [
  { i: "🤍", t: "Pazienza" },
  { i: "🤝", t: "Rispetto" },
  { i: "⏰", t: "Puntualità" },
  { i: "😊", t: "Sorriso" },
];

const aboutCards = [
  {
    cls: "ab1", icon: "🤍",
    title: "Affidabile & Puntuale",
    text: "Prendo sul serio la fiducia che una famiglia mi affida. Sono presente, precisa e sempre raggiungibile per qualsiasi necessità.",
  },
  {
    cls: "ab2", icon: "🌸",
    title: "Paziente & Rispettosa",
    text: "Ogni persona ha la sua storia e i suoi ritmi. Ascolto con calma, rispetto le abitudini e la dignità di chi assisto.",
  },
  {
    cls: "ab3", icon: "☀️",
    title: "Premurosa & Solare",
    text: "Un sorriso e una buona parola cambiano la giornata. Porto serenità e compagnia, perché il benessere è anche emotivo.",
  },
  {
    cls: "ab4", icon: "📱",
    title: "Al passo coi tempi",
    text: "Grazie ai miei studi in informatica, aiuto anche con smartphone, videochiamate e piccole difficoltà tecnologiche di ogni giorno.",
  },
];

const services = [
  { cls: "s1", icon: "💬", title: "Compagnia & dialogo", text: "Conversazione, lettura, giochi di carte e passatempi per tenere la mente attiva e allontanare la solitudine." },
  { cls: "s2", icon: "🛁", title: "Cura della persona", text: "Aiuto discreto e rispettoso nell'igiene e nelle attività quotidiane, sempre nel rispetto della dignità." },
  { cls: "s3", icon: "🍲", title: "Pasti & cucina", text: "Preparazione di pasti semplici e genuini, seguendo i gusti e le indicazioni alimentari della persona." },
  { cls: "s4", icon: "🏡", title: "Cura della casa", text: "Piccole faccende domestiche, ordine e pulizia per mantenere un ambiente sereno e accogliente." },
  { cls: "s5", icon: "🚶‍♀️", title: "Accompagnamento", text: "Passeggiate, spesa, uscite e accompagnamento a visite mediche, in totale sicurezza." },
  { cls: "s6", icon: "💊", title: "Routine & promemoria", text: "Attenzione agli orari delle medicine e della giornata, con promemoria gentili e costanti." },
];

const steps = [
  { n: "1", title: "Ci conosciamo", text: "Una chiacchierata, anche telefonica, per capire le esigenze della persona e della famiglia." },
  { n: "2", title: "Piano su misura", text: "Definiamo insieme orari, attività e abitudini, per un'assistenza costruita su di voi." },
  { n: "3", title: "Presenza costante", text: "Offro cura, attenzione e aggiornamenti regolari ai familiari, per la massima tranquillità." },
];

/*
  GALLERIA — foto gratuite Pexels (licenza libera, anche uso commerciale).
  Se un link non carica, viene usato il file locale in public/assets/,
  e in ultimo la card colorata. Puoi sostituirle con le tue foto reali.
*/
const px = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`;

const galleryItems = [
  { src: px(4596795), fallbackSrc: "/assets/gallery1.jpg", cls: "gp1", icon: "🚶‍♀️", label: "Passeggiate all'aria aperta" },
  { src: px(3785693), fallbackSrc: "/assets/gallery2.jpg", cls: "gp2", icon: "🍲", label: "Cucinare insieme" },
  { src: px(5473289), fallbackSrc: "/assets/gallery3.jpg", cls: "gp3", icon: "📖", label: "Lettura & compagnia" },
  { src: px(6838583), fallbackSrc: "/assets/gallery4.jpg", cls: "gp4", icon: "🃏", label: "Giochi di carte & memoria" },
  { src: px(7658788), fallbackSrc: "/assets/gallery5.jpg", cls: "gp5", icon: "🌿", label: "Giardinaggio & orto" },
  { src: px(6414614), fallbackSrc: "/assets/gallery6.jpg", cls: "gp6", icon: "📱", label: "Videochiamate con i familiari" },
];

const techChips = ["💻 Studentessa di Informatica", "🌱 In crescita", "⚡ Motivata", "🤍 Con il cuore"];

/* ─── GALLERY CARD ─── */
function GalleryCard({ src, fallbackSrc, cls, icon, label, onOpen, delay }) {
  // prova `src`, poi `fallbackSrc` (file locale), poi la card colorata
  const [current, setCurrent] = useState(src);
  const [imgOk, setImgOk] = useState(true);
  const handleError = () => {
    if (fallbackSrc && current !== fallbackSrc) setCurrent(fallbackSrc);
    else setImgOk(false);
  };
  return (
    <div
      className="g-item reveal"
      style={{ "--d": delay }}
      onClick={() => imgOk && onOpen({ src: current, label })}
    >
      {imgOk ? (
        <>
          <img
            className="g-img"
            src={current}
            alt={label}
            loading="lazy"
            decoding="async"
            onError={handleError}
          />
          <div className="g-cap">{label}</div>
        </>
      ) : (
        <div className={`g-ph ${cls}`}>
          <div className="g-icon">{icon}</div>
          <span>{label}</span>
        </div>
      )}
    </div>
  );
}

/* ─── FOTO HERO con fallback ─── */
const HERO_SRCS = [
  // Pexels (gratuita): operatrice che parla con un'anziana
  "https://images.pexels.com/photos/18459702/pexels-photo-18459702.jpeg?auto=compress&cs=tinysrgb&w=900&h=1100&fit=crop",
  // La tua foto personale (public/assets/photo.jpg)
  "/assets/photo.jpg",
];

function ProfilePhoto() {
  const [idx, setIdx] = useState(0);
  return idx < HERO_SRCS.length ? (
    <img
      className="profile-photo"
      src={HERO_SRCS[idx]}
      alt="Assistenza e compagnia per persone anziane"
      fetchpriority="high"
      onError={() => setIdx((i) => i + 1)}
    />
  ) : (
    <div className="photo-fallback">🤍</div>
  );
}

/* ─── MAIN COMPONENT ─── */
export default function Home() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

    const onScroll = () => {
      setNavScrolled(window.scrollY > 20);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { obs.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => e.key === "Escape" && setLightbox(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <>
      <style>{css}</style>

      <div className="progress" style={{ width: `${progress}%` }} />

      {/* ── NAV ── */}
      <nav className={navScrolled ? "scrolled" : ""}>
        <div className="nav-inner">
          <a className="nav-logo" href="#home">
            <span className="heart">🤍</span> Ahlem
          </a>
          <button
            className={`burger ${menuOpen ? "open" : ""}`}
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
          <div className={`nav-links ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(false)}>
            {navLinks.map(([href, label]) => (
              <a key={href} href={href}>{label}</a>
            ))}
            <a className="cta" href="#contatti">Contattami</a>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <header className="hero" id="home">
        <div className="hero-orb ho1" />
        <div className="hero-orb ho2" />
        <div className="hero-inner">
          <div className="hero-text">
            <div className="pill"><span className="live" /> Assistenza anziani · Firenze</div>
            <p className="eyebrow">Ciao, sono Ahlem Briki 👋</p>
            <h1>
              Un aiuto <em>affidabile</em> per chi ami, ogni giorno.
            </h1>
            <p className="hero-sub">
              Offro assistenza, compagnia e cura a persone anziane, con pazienza, rispetto e
              tanto cuore — per dare serenità a loro e tranquillità alla famiglia.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={`tel:${TEL}`}>📞 {TEL_LABEL}</a>
              <a className="btn btn-wa" href={WA} target="_blank" rel="noreferrer">💬 WhatsApp</a>
            </div>
            <div className="trust">
              <span>✅ Puntuale</span>
              <span>🤝 Rispettosa</span>
              <span>💛 Paziente</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="photo-stage">
              <div className="photo-back" />
              <div className="photo-dots" />
              <ProfilePhoto />
              <div className="fcard fc1">
                <div className="ico">📅</div>
                <div>Disponibile<small>Feriali & weekend</small></div>
              </div>
              <div className="fcard fc2">
                <div className="ico">📍</div>
                <div>Firenze<small>e dintorni</small></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ── STRIP VALORI ── */}
      <div className="strip">
        <div className="strip-inner">
          {stripItems.map((s) => (
            <div className="strip-item" key={s.t}><i>{s.i}</i> {s.t}</div>
          ))}
        </div>
      </div>

      {/* ── CHI SONO ── */}
      <section className="sec" id="about">
        <div className="sec-inner">
          <div className="sec-head reveal">
            <div className="sec-badge">🤍 Chi sono</div>
            <h2 className="sec-title">Prendersi cura è una vocazione</h2>
            <p className="sec-sub">
              Una giovane donna seria, empatica e organizzata. Credo che ogni persona anziana
              meriti attenzione, ascolto e una presenza rassicurante accanto a sé.
            </p>
          </div>
          <div className="about-grid">
            {aboutCards.map((c, i) => (
              <div className={`about-card reveal ${c.cls}`} key={c.title} style={{ "--d": `${i * 0.1}s` }}>
                <div className="ic">{c.icon}</div>
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="quote-card reveal">
            <p>"Mi prendo cura dei vostri cari come se fossero i miei."</p>
            <span>Ogni persona è unica: mi adatto ai suoi ritmi, alle sue abitudini e ai suoi bisogni.</span>
          </div>
        </div>
      </section>

      {/* ── SERVIZI ── */}
      <section className="sec services" id="servizi">
        <div className="sec-inner">
          <div className="sec-head center reveal">
            <div className="sec-badge">🌿 Servizi</div>
            <h2 className="sec-title">Come posso aiutarvi</h2>
            <p className="sec-sub">
              Un supporto completo e personalizzato, pensato per rendere le giornate più
              serene, sicure e piene di compagnia.
            </p>
          </div>
          <div className="svc-grid">
            {services.map((s, i) => (
              <div className={`svc reveal ${s.cls}`} key={s.title} style={{ "--d": `${(i % 3) * 0.1}s` }}>
                <div className="ic">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COME LAVORO ── */}
      <section className="sec" id="metodo">
        <div className="sec-inner">
          <div className="sec-head center reveal">
            <div className="sec-badge">🧭 Come lavoro</div>
            <h2 className="sec-title">Tre semplici passi</h2>
            <p className="sec-sub">Un percorso chiaro e trasparente, per iniziare con fiducia.</p>
          </div>
          <div className="steps">
            {steps.map((s, i) => (
              <div className="step reveal" key={s.n} style={{ "--d": `${i * 0.15}s` }}>
                <div className="num">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERIA ── */}
      <section className="sec gallery" id="gallery">
        <div className="sec-inner">
          <div className="sec-head reveal">
            <div className="sec-badge">📸 Galleria</div>
            <h2 className="sec-title">Momenti di vita quotidiana</h2>
            <p className="sec-sub">
              Piccoli gesti, passeggiate, risate e attività che rendono ogni giorno speciale.
            </p>
          </div>
          <div className="gallery-grid">
            {galleryItems.map((g, i) => (
              <GalleryCard key={g.label} {...g} onOpen={setLightbox} delay={`${(i % 3) * 0.08}s`} />
            ))}
          </div>
        </div>
      </section>

      {/* ── STUDENTESSA / TECNOLOGIA ── */}
      <section className="sec">
        <div className="sec-inner">
          <div className="tech-box reveal">
            <div className="tech-inner">
              <div className="tech-visual">💻</div>
              <div className="tech-content">
                <div className="sec-badge">🎓 Studentessa</div>
                <h2 className="sec-title">Giovane, motivata e al passo coi tempi</h2>
                <p className="txt">
                  Sto frequentando un corso di studi in <strong>sviluppo informatico</strong>.
                  Questo mi permette di aiutare anche con <strong>smartphone, tablet e videochiamate</strong>,
                  per restare sempre vicini ai familiari.
                </p>
                <p className="txt">
                  Lavoro come assistente per <strong>finanziare i miei studi</strong> e per fare un'esperienza
                  umana preziosa: sono <strong>seria, ambiziosa e organizzata</strong>, e metto tutto
                  l'impegno in ciò che faccio.
                </p>
                <div className="chips">
                  {techChips.map((c) => <span className="chip" key={c}>{c}</span>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTATTI ── */}
      <section className="sec" id="contatti" style={{ paddingTop: 20 }}>
        <div className="sec-inner">
          <div className="contact-card reveal">
            <h2>Parliamone insieme, <em>senza impegno.</em></h2>
            <p className="sub">
              Raccontatemi le vostre esigenze: troveremo insieme la soluzione migliore per il
              vostro caro.
            </p>
            <div className="contact-actions">
              <a className="btn btn-primary" href={`tel:${TEL}`}>📞 {TEL_LABEL}</a>
              <a className="btn btn-wa" href={WA} target="_blank" rel="noreferrer">💬 WhatsApp</a>
              <a className="btn btn-ghost" href={`mailto:${MAIL}`}>✉️ {MAIL}</a>
            </div>
            <div className="avail">📅 Disponibile nei giorni feriali e nel weekend · Orari flessibili · Firenze e dintorni</div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <div className="f-name">Ahlem Briki 🤍</div>
        <div className="f-links">
          <a href={`tel:${TEL}`}>📞 {TEL_LABEL}</a>
          <a href={`mailto:${MAIL}`}>✉️ {MAIL}</a>
        </div>
        <p className="f-copy">© 2026 Ahlem Briki · Assistenza anziani & Studentessa di Informatica · Firenze, Italia</p>
      </footer>

      {/* ── BARRA CHIAMATA (solo mobile) ── */}
      <div className="mobile-bar">
        <a className="call" href={`tel:${TEL}`}>📞 Chiama</a>
        <a className="wa" href={WA} target="_blank" rel="noreferrer">💬 WhatsApp</a>
      </div>

      {/* ── LIGHTBOX ── */}
      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button aria-label="Chiudi" onClick={() => setLightbox(null)}>✕</button>
          <img src={lightbox.src} alt={lightbox.label} onClick={(e) => e.stopPropagation()} />
          <p>{lightbox.label}</p>
        </div>
      )}
    </>
  );
}