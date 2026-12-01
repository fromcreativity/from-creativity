/*!
 * From Creativity / Wix Custom Element
 * VERSION: 2026-12-01T-REGION-BUSINESS
 * Purpose-based services and current prices. Previous releases remain in Git history.
 */
(function(){
  if (typeof customElements === 'undefined') return;
  if (customElements.get('from-creativity-page-v4')) return;

  const VERSION = '2026-12-01T-REGION-BUSINESS';

  const STYLES = `<style>
.fc-app *,.fc-app *::before,.fc-app *::after{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:rgba(194,160,109,0.2)}
.fc-app{-webkit-text-size-adjust:100%;text-size-adjust:100%;scroll-behavior:smooth}
.fc-app{overflow-x:hidden;width:100%;max-width:100%;box-sizing:border-box}

.fc-app{
  --ink:#0A0907;--paper:#F5F1E8;--gold:#C2A06D;
  --gold-soft:rgba(194,160,109,0.4);--red:#E94B2B;--gray:#3A3833;
  --serif-en:'Cormorant Garamond', serif;
  --serif-jp:'Shippori Mincho B1','Noto Serif JP', serif;
  --sans-jp:'Noto Sans JP', sans-serif;
  --display:'Bebas Neue', sans-serif;
}

.fc-app{
  background:var(--ink);color:var(--paper);
  font-family:var(--sans-jp);font-weight:300;
  line-height:1.8;letter-spacing:0.04em;
}
img{max-width:100%;display:block;height:auto}
a{color:inherit;text-decoration:none}
button{cursor:pointer;font:inherit;color:inherit}

.fc-app::before{
  content:'';position:absolute;inset:0;pointer-events:none;z-index:9998;
  background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.4 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  opacity:0.08;mix-blend-mode:overlay;
}


/* NAV */
nav.top{
  position:fixed;top:0;left:0;right:0;z-index:1000;
  display:flex;align-items:center;justify-content:space-between;
  padding:14px 36px 14px 56px;
  background:linear-gradient(180deg,rgba(10,9,7,0.85) 0%,rgba(10,9,7,0.65) 80%,rgba(10,9,7,0) 100%);
  backdrop-filter:blur(14px) saturate(140%);
  -webkit-backdrop-filter:blur(14px) saturate(140%);
  border-bottom:1px solid rgba(194,160,109,0.18);
  box-shadow:0 8px 32px rgba(0,0,0,0.18);
  font-family:var(--display);letter-spacing:0.22em;font-size:12px;color:var(--paper);
  transition:background .5s,padding .5s,backdrop-filter .5s;
}
nav.top .logo{
  display:flex;align-items:center;gap:12px;
  padding:0 14px 0 6px;border-radius:30px;
  transition:background .4s;
}
nav.top .logo:hover{background:rgba(194,160,109,0.08)}
nav.top .logo svg{width:24px;height:44px;flex:0 0 24px;display:block;filter:drop-shadow(0 4px 10px rgba(194,160,109,0.25))}
nav.top .logo .logo-wordmark{display:flex;flex-direction:column;gap:4px;line-height:1.2}
nav.top .logo .logo-owner{font-family:var(--serif-jp);font-size:12px;font-weight:400;letter-spacing:0.24em;color:var(--gold);text-transform:none}
nav.top .logo .logo-text{
  font-family:Georgia,'Times New Roman',serif;text-transform:none;font-size:20px;letter-spacing:0.12em;
  color:var(--paper);font-weight:700;
  background:linear-gradient(120deg,#F5F1E8 0%,#C2A06D 50%,#F5F1E8 100%);
  -webkit-background-clip:text;background-clip:text;
  -webkit-text-fill-color:transparent;color:transparent;
}
/* メニューを右寄せに配置 */
nav.top ul{
  display:flex;align-items:center;gap:32px;list-style:none;
  margin-left:auto;margin-right:0;
}
nav.top ul li{position:relative}
nav.top ul a{
  position:relative;display:inline-block;padding:10px 14px;
  color:var(--paper);transition:color .4s;
  border-radius:4px;
}
nav.top ul a::before{
  content:'';position:absolute;inset:0;border-radius:4px;
  background:linear-gradient(135deg,rgba(194,160,109,0.22),rgba(194,160,109,0.05));
  opacity:0;transition:opacity .4s;pointer-events:none;
}
nav.top ul a::after{
  content:'';position:absolute;left:14px;right:14px;bottom:6px;height:1px;
  background:linear-gradient(90deg,transparent,var(--gold) 50%,transparent);
  transform:scaleX(0);transform-origin:center;
  transition:transform .5s cubic-bezier(.7,0,.3,1);
}
nav.top ul a:hover{color:var(--gold)}
nav.top ul a:hover::before{opacity:1}
nav.top ul a:hover::after{transform:scaleX(1)}

/* ページ遷移リンク（Legal / Contact）はアンカーと区別する */
nav.top ul li.nav-div{
  width:1px;height:14px;background:var(--gold-soft);
  margin:0 4px;flex:0 0 auto;
}
nav.top ul a.nav-page::after{display:none}
nav.top ul a.nav-page{
  color:rgba(245,241,232,0.72);
  border:1px solid rgba(194,160,109,0.28);
  padding:10px 18px;letter-spacing:0.22em;
}
nav.top ul a.nav-page:hover{
  color:var(--gold);border-color:var(--gold);
}
nav.top ul a.nav-contact{
  color:var(--ink);background:var(--gold);border-color:var(--gold);
  font-weight:500;letter-spacing:0.24em;
}
nav.top ul a.nav-contact::before{display:none}
nav.top ul a.nav-contact:hover{
  color:var(--ink);background:#F0DEB6;border-color:#F0DEB6;
}
/* ※ 旧「li:last-child」指定は撤去。
   .nav-contact より詳細度が高く、金文字が金背景に重なって
   ホバーするまで文字が見えない状態になっていた。 */
.nav-toggle{display:none}

/* HERO ─ シネスコのブランキングと同じ純黒。動画は輪郭なしで浮かび上がる */
.hero{
  position:relative;
  display:flex;align-items:center;
  padding:120px 40px 90px;overflow:hidden;
  background:#000;
}
.hero-grid{
  position:relative;z-index:2;
  width:100%;max-width:1720px;margin:0 auto;
  display:grid;
  grid-template-columns:0.86fr 1.44fr;
  gap:44px;
  align-items:center;
}
.hero-text{position:relative;z-index:3}

/* 動画ブロック：枠線・背景色なし。縁がふわっと闇に溶ける */
.hero-video{
  position:relative;width:100%;
  aspect-ratio:16/9;
  background:transparent;border:0;overflow:visible;
  opacity:0;transform:translateY(24px);
  animation:videoIn 1.6s cubic-bezier(.5,0,.1,1) .6s forwards;
}
@keyframes videoIn{
  0%{opacity:0;transform:translateY(24px)}
  100%{opacity:1;transform:translateY(0)}
}
/* 背後のやわらかい光（動画が闇から浮かび上がる表現） */
.hero-video::before{
  content:'';position:absolute;z-index:0;pointer-events:none;
  inset:-14% -10%;
  background:
    radial-gradient(ellipse 60% 55% at 50% 50%, rgba(194,160,109,0.20) 0%, rgba(194,160,109,0.07) 42%, transparent 72%),
    radial-gradient(ellipse 42% 40% at 50% 52%, rgba(255,238,205,0.10) 0%, transparent 70%);
  filter:blur(26px);
}
.hero-video video{
  position:absolute;inset:0;z-index:1;
  width:100%;height:100%;
  object-fit:contain;
  background:transparent;
  display:block;
  /* 四辺をなだらかにフェードさせ、黒背景と同化させる */
  -webkit-mask-image:
    linear-gradient(to right, transparent 0, #000 5%, #000 95%, transparent 100%),
    linear-gradient(to bottom, transparent 0, #000 6%, #000 94%, transparent 100%);
  -webkit-mask-composite:source-in;
  mask-image:
    linear-gradient(to right, transparent 0, #000 5%, #000 95%, transparent 100%),
    linear-gradient(to bottom, transparent 0, #000 6%, #000 94%, transparent 100%);
  mask-composite:intersect;
}

/* 動画下のラベル（CONCEPT MOVIE のみ） */
.hero-video-meta{
  position:absolute;bottom:-46px;left:0;right:0;z-index:3;
  display:flex;justify-content:center;
  font-family:var(--display);font-size:17px;letter-spacing:0.62em;
  text-indent:0.62em;
  color:var(--gold);opacity:0;
  animation:fade 1.2s ease 2.0s forwards;
  pointer-events:none;
}

/* ── カスタム動画コントロール ───────────────── */
.video-ctrl{
  position:absolute;z-index:4;
  left:6%;right:6%;bottom:4%;
  display:flex;align-items:center;gap:12px;
  padding:9px 14px;border-radius:40px;
  background:rgba(10,9,7,0.55);
  backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
  border:1px solid rgba(194,160,109,0.22);
  opacity:0;transform:translateY(6px);pointer-events:none;
  transition:opacity .45s ease, transform .45s ease;
}
.hero-video:hover .video-ctrl,
.hero-video:focus-within .video-ctrl,
.video-ctrl.is-visible{opacity:1;transform:translateY(0);pointer-events:auto}
.vc-btn{
  flex:0 0 auto;width:30px;height:30px;
  display:flex;align-items:center;justify-content:center;
  background:none;border:0;cursor:pointer;padding:0;
  color:var(--gold);border-radius:50%;
  transition:background .3s, color .3s, transform .3s;
}
.vc-btn:hover{background:rgba(194,160,109,0.18);color:#F0DEB6;transform:scale(1.08)}
.vc-btn svg{width:15px;height:15px;display:block;fill:currentColor}
.vc-btn .ic-alt{display:none}
.vc-btn.is-alt .ic-main{display:none}
.vc-btn.is-alt .ic-alt{display:block}
/* シークバー */
.vc-seek{flex:1 1 auto;display:flex;align-items:center;min-width:0}
.vc-range{
  -webkit-appearance:none;appearance:none;
  width:100%;height:3px;border-radius:2px;
  background:linear-gradient(to right,var(--gold) 0%,var(--gold) var(--p,0%),rgba(245,241,232,0.22) var(--p,0%),rgba(245,241,232,0.22) 100%);
  cursor:pointer;outline:none;
}
.vc-range::-webkit-slider-thumb{
  -webkit-appearance:none;appearance:none;
  width:11px;height:11px;border-radius:50%;
  background:var(--gold);border:0;cursor:pointer;
  box-shadow:0 0 10px rgba(194,160,109,0.7);
  transition:transform .25s;
}
.vc-range:hover::-webkit-slider-thumb{transform:scale(1.25)}
.vc-range::-moz-range-thumb{
  width:11px;height:11px;border-radius:50%;
  background:var(--gold);border:0;cursor:pointer;
}
.vc-time{
  flex:0 0 auto;font-family:var(--display);font-size:10px;
  letter-spacing:0.14em;color:rgba(245,241,232,0.75);
  font-variant-numeric:tabular-nums;white-space:nowrap;
}

.hero-video-placeholder{display:none}
.hero::after{display:none}
.hero > div, .hero > a{position:relative;z-index:2}

/* H1 ─ ヒーローはここから始まる（上に余計な要素を置かない）
   3行組み：人は誰もが、／語るべき物語を／持っている。
   最長行は「語るべき物語を」の7文字。これが収まる上限までサイズを上げる */
.hero h1{
  font-family:var(--serif-jp);font-weight:500;
  font-size:clamp(30px,4.2vw,76px);line-height:1.36;
  letter-spacing:0.02em;color:var(--paper);
  margin-bottom:34px;
  text-shadow:0 4px 40px rgba(0,0,0,0.6);
  line-break:strict;word-break:normal;overflow-wrap:normal;
}
.hero h1 em{
  display:block;font-family:var(--serif-jp);font-style:normal;font-weight:300;
  font-size:clamp(13px,1.4vw,20px);color:var(--gold);
  letter-spacing:0.08em;line-height:1.6;margin-top:24px;
  opacity:0;animation:fade 1.5s ease 1.0s forwards;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
}
@keyframes fade{to{opacity:1}}

.hero .lead{
  max-width:560px;font-family:var(--serif-jp);font-size:clamp(15px,1.25vw,19px);
  line-height:2.15;color:var(--paper);font-weight:300;letter-spacing:0.05em;
  opacity:0;animation:fade 1.5s ease 1.4s forwards;
}
.hero .lead .accent{color:var(--gold);font-style:italic;font-family:var(--serif-en)}

/* .scroll-hint は .fc-app .scroll-hint{display:none} で非表示 */
.scroll-hint{display:none}


/* AWARDS */
.awards{
  border-top:1px solid var(--gold-soft);border-bottom:1px solid var(--gold-soft);
  padding:48px 0;overflow:hidden;background:#000;position:relative;
}
.awards::before,.awards::after{
  content:'';position:absolute;top:0;bottom:0;width:120px;z-index:2;pointer-events:none;
}
.awards::before{left:0;background:linear-gradient(90deg,#000,transparent)}
.awards::after{right:0;background:linear-gradient(-90deg,#000,transparent)}
.awards-label{text-align:center;font-family:var(--display);font-size:11px;letter-spacing:0.5em;color:var(--gold);margin-bottom:30px}
.awards-track{display:flex;gap:80px;animation:marquee 40s linear infinite;width:max-content;will-change:transform;backface-visibility:hidden;-webkit-backface-visibility:hidden;transform:translateZ(0)}
.awards-track:hover{animation-play-state:paused}
@keyframes marquee{from{transform:translate3d(0,0,0)}to{transform:translate3d(-50%,0,0)}}
.award-item{display:flex;align-items:center;gap:24px;white-space:nowrap;padding:0 30px}
.award-item img.laurel-img{height:120px;width:auto;display:block;filter:brightness(1.05) contrast(1.05)}
.award-item .award-text{display:flex;flex-direction:column;gap:4px}
.award-item .award-name{font-family:var(--serif-en);font-size:16px;color:var(--paper);font-style:italic;font-weight:400;line-height:1.3}
.award-item .award-meta{font-family:var(--display);font-size:10px;color:var(--gold);letter-spacing:0.35em}
.award-item .award-sub{font-family:var(--sans-jp);font-size:10px;color:rgba(245,241,232,0.5);letter-spacing:0.1em;font-weight:300}

/* SECTION COMMON */
section{position:relative;padding:140px 48px}
.section-num{font-family:var(--display);font-size:11px;letter-spacing:0.4em;color:var(--gold);margin-bottom:20px;display:flex;align-items:center;gap:14px}
.section-num::before{content:'';width:40px;height:1px;background:var(--gold)}
.section-h{font-family:var(--serif-jp);font-size:clamp(36px,5vw,60px);line-height:1.3;font-weight:400;letter-spacing:0.05em;margin-bottom:48px;color:var(--paper)}
.section-h em{font-family:var(--serif-en);font-style:italic;color:var(--gold);font-weight:300}

/* NEWS ／ 新着情報 */
.news{
  background:linear-gradient(180deg,#0D0B09,#0A0907);
  border-bottom:1px solid var(--gold-soft);
  padding:56px 48px;
}
.news-inner{max-width:1100px;margin:0 auto}
.news-label{
  font-family:var(--display);font-size:11px;letter-spacing:0.5em;color:var(--gold);
  margin-bottom:24px;display:flex;align-items:center;gap:14px;
}
.news-label::before{content:'';width:40px;height:1px;background:var(--gold)}
.news-list{list-style:none;display:flex;flex-direction:column}
.news-list li{border-bottom:1px solid rgba(194,160,109,0.16)}
.news-list li:first-child{border-top:1px solid rgba(194,160,109,0.16)}
.news-list a{
  display:grid;grid-template-columns:100px 1fr auto;gap:24px;align-items:center;
  padding:18px 6px;transition:background .4s,padding-left .4s;
}
.news-list a:hover{background:rgba(194,160,109,0.06);padding-left:14px}
.news-date{font-family:var(--display);font-size:11px;letter-spacing:0.3em;color:var(--gold)}
.news-title{
  font-family:var(--serif-jp);font-size:15px;font-weight:400;color:var(--paper);
  letter-spacing:0.04em;line-height:1.6;
}
.news-tag{
  display:inline-block;margin-right:12px;padding:3px 9px;
  font-family:var(--display);font-size:9px;letter-spacing:0.25em;
  border:1px solid var(--gold-soft);color:var(--gold);vertical-align:2px;
}
.news-arrow{font-size:16px;color:var(--gold);transition:transform .4s;display:inline-block}
.news-list a:hover .news-arrow{transform:translateX(6px)}

/* CLIENT WORKS ／ 法人・店舗向け制作実績 */
.client-works{padding:80px 48px 90px;background:var(--ink)}
.client-head{max-width:1400px;margin:0 auto 46px}
.client-head .section-h{margin-bottom:18px}
.client-lead{
  font-family:var(--serif-jp);font-size:14.5px;line-height:2.1;
  color:rgba(245,241,232,0.7);font-weight:300;letter-spacing:0.04em;max-width:720px;
}
.client-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;max-width:1400px;margin:0 auto}
.client-card{
  position:relative;padding:36px 30px 34px;
  border:1px solid var(--gold-soft);background:rgba(194,160,109,0.03);
  transition:background .6s,border-color .6s,transform .6s,box-shadow .6s;
}
.client-card:hover{
  background:rgba(194,160,109,0.07);border-color:var(--gold);
  transform:translateY(-5px);box-shadow:0 24px 60px rgba(0,0,0,0.4);
}
.client-no{
  font-family:var(--serif-en);font-style:italic;font-weight:300;
  font-size:34px;color:var(--gold);line-height:1;margin-bottom:18px;opacity:0.85;
}
.client-client{
  font-family:var(--serif-jp);font-size:15px;font-weight:500;
  color:var(--paper);letter-spacing:0.06em;line-height:1.5;margin-bottom:6px;
}
.client-type{
  font-family:var(--display);font-size:10px;letter-spacing:0.34em;color:var(--gold);
  padding-bottom:16px;margin-bottom:16px;border-bottom:1px solid rgba(194,160,109,0.22);
}
.client-type .jp{font-family:var(--serif-jp);font-size:11.5px;letter-spacing:0.1em}
.client-card p{
  font-family:var(--serif-jp);font-size:13.5px;line-height:2.05;
  color:rgba(245,241,232,0.75);font-weight:300;letter-spacing:0.03em;
}
.client-foot{
  max-width:1400px;margin:26px auto 0;
  font-family:'Noto Sans JP',var(--sans-jp),sans-serif;
  font-size:11.5px;font-weight:300;line-height:1.9;
  color:rgba(245,241,232,0.5);letter-spacing:0.04em;
}

/* THEMES ／ こんなご相談に */
.themes{padding:120px 48px;background:var(--ink)}
.themes-head{max-width:1400px;margin:0 auto 44px}
.themes-head .section-h{margin-bottom:18px}
.themes-lead{
  font-family:var(--serif-jp);font-size:15px;line-height:2.1;
  color:rgba(245,241,232,0.75);font-weight:300;letter-spacing:0.04em;max-width:820px;
}
.themes-lead em{font-style:normal;color:var(--gold);font-weight:500}
.themes-grid{
  display:grid;grid-template-columns:repeat(3,1fr);gap:18px;
  max-width:1400px;margin:0 auto;
}
.theme-card{
  border-left:2px solid var(--gold-soft);
  padding:22px 24px 24px;
  background:rgba(194,160,109,0.03);
  transition:border-color .5s,background .5s,transform .5s;
}
.theme-card:hover{
  border-left-color:var(--gold);
  background:rgba(194,160,109,0.08);
  transform:translateX(4px);
}
.theme-cat{
  display:block;
  font-family:var(--serif-jp);font-size:15px;font-weight:500;
  color:var(--paper);letter-spacing:0.09em;line-height:1.5;
  margin-bottom:14px;padding-bottom:9px;
  border-bottom:1px solid var(--gold);
  position:relative;
  transition:color .45s, border-color .45s;
}
/* 下線の左端に短い太線を重ねてアクセントにする */
.theme-cat::after{
  content:'';position:absolute;left:0;bottom:-1px;
  width:26px;height:2px;background:var(--gold);
  transition:width .5s cubic-bezier(.5,0,.1,1);
}
.theme-card:hover .theme-cat{color:#F0DEB6;border-bottom-color:#F0DEB6}
.theme-card:hover .theme-cat::after{width:52px;background:#F0DEB6}
.theme-desc{
  font-family:var(--serif-jp);font-size:12.5px;line-height:1.95;
  color:rgba(245,241,232,0.68);font-weight:300;letter-spacing:0.02em;
}
.theme-desc em{font-style:normal;color:var(--gold);font-weight:400}
.themes-foot{
  max-width:1400px;margin:34px auto 0;padding-top:26px;
  border-top:1px solid var(--gold-soft);
  font-family:var(--serif-jp);font-size:13.5px;line-height:2;
  color:rgba(245,241,232,0.7);font-weight:300;letter-spacing:0.03em;
}
.themes-foot strong{color:var(--gold);font-weight:500}

/* SERVICES */
.services-intro{max-width:780px;font-family:var(--serif-jp);font-size:17px;line-height:2.1;color:var(--paper);margin-bottom:40px;letter-spacing:0.05em}
.services-intro em{font-style:normal;color:var(--gold);font-weight:500;border-bottom:1px solid var(--gold-soft);padding-bottom:2px}

/* 一貫担当アピール */
.all-in-one{
  max-width:780px;margin:0 auto 80px;padding:32px 36px;
  border:1px solid var(--gold-soft);background:rgba(194,160,109,0.04);
  display:flex;flex-direction:column;align-items:center;gap:18px;text-align:center;
}
.all-in-one-label{
  font-family:var(--display);font-size:11px;letter-spacing:0.5em;color:var(--gold);
}
.all-in-one-flow{
  display:flex;align-items:center;gap:14px;flex-wrap:wrap;justify-content:center;
  font-family:var(--serif-jp);font-size:18px;font-weight:500;color:var(--paper);letter-spacing:0.18em;
}
.all-in-one-flow .dot{color:var(--gold);font-size:16px;letter-spacing:0}
.all-in-one-text{
  font-family:var(--serif-jp);font-size:14px;line-height:2;color:rgba(245,241,232,0.8);font-weight:300;letter-spacing:0.04em;
}
.all-in-one-text em{color:var(--gold);font-style:normal;font-weight:500}
/* Service section前に余白追加。他セクションと幅を揃える */
#service{padding-top:200px}
.case-grid{display:grid;grid-template-columns:repeat(2,1fr);border:1px solid var(--gold-soft)}
.case{position:relative;padding:80px 60px;overflow:hidden;transition:background-color .6s}
.case:not(:last-child){border-right:1px solid var(--gold-soft)}
.case--feature{
  grid-column:1/-1;
  border-right:none !important;
  border-top:1px solid var(--gold-soft);
  background:rgba(194,160,109,0.05);
}
.case--feature:hover{background:rgba(194,160,109,0.08)}
.case--feature h3 em{font-family:var(--serif-jp);font-style:normal;color:var(--gold)}
.case--feature .plan-list{max-width:640px}
.case--feature .plan-name{font-size:15px}
.case:hover{background:rgba(194,160,109,0.05)}
.case .case-no{font-family:var(--serif-en);font-style:italic;font-size:80px;color:var(--gold);font-weight:300;line-height:1;margin-bottom:30px;transition:transform .6s cubic-bezier(.7,0,.3,1)}
.case:hover .case-no{transform:translateX(20px) rotate(-3deg)}
.case h3{font-family:var(--serif-jp);font-size:26px;line-height:1.6;font-weight:500;letter-spacing:0.04em;margin-bottom:24px}
.case p{font-family:var(--serif-jp);font-size:15px;line-height:2.1;color:rgba(245,241,232,0.75);margin-bottom:36px;letter-spacing:0.04em}
.case .stamp{position:absolute;top:30px;right:30px;font-family:var(--display);font-size:10px;letter-spacing:0.4em;color:var(--gold);border:1px solid var(--gold);padding:6px 12px;border-radius:30px;opacity:0.7}
/* 料金表示 */
.plan-list{border-top:1px solid var(--gold-soft);margin:28px 0 16px}
.plan-row{
  padding:18px 0;border-bottom:1px solid rgba(194,160,109,0.18);
  transition:background .4s,padding-left .4s;
}
.plan-row:hover{background:rgba(194,160,109,0.05);padding-left:8px}
.plan-head{display:flex;justify-content:space-between;align-items:baseline;gap:16px;flex-wrap:wrap}
.plan-name{
  font-family:'Noto Sans JP',var(--sans-jp),sans-serif;
  font-size:14px;font-weight:500;color:var(--paper);letter-spacing:0.16em;
}
.plan-price{
  font-family:'Noto Sans JP',var(--sans-jp),sans-serif;
  font-weight:400;font-style:normal;font-size:27px;color:var(--gold);
  line-height:1;letter-spacing:0.01em;white-space:nowrap;
  font-variant-numeric:tabular-nums;font-feature-settings:'tnum' 1;
}
.plan-price small{font-size:0.6em;margin-left:3px;font-weight:300;letter-spacing:0}
.plan-spec{
  font-family:'Noto Sans JP',var(--sans-jp),sans-serif;
  font-size:11.5px;color:rgba(245,241,232,0.55);
  margin-top:7px;letter-spacing:0.03em;font-weight:300;
}
.price-note{
  font-family:'Noto Sans JP',var(--sans-jp),sans-serif;
  font-size:11.5px;line-height:1.9;
  color:rgba(245,241,232,0.5);margin:0;letter-spacing:0.03em;font-weight:300;
}
.price-foot{
  max-width:1280px;margin:20px auto 0;
  font-family:'Noto Sans JP',var(--sans-jp),sans-serif;
  font-size:11.5px;font-weight:300;line-height:1.9;
  color:rgba(245,241,232,0.5);letter-spacing:0.04em;text-align:right;
}
.case .cta{display:inline-flex;align-items:center;gap:14px;font-family:var(--display);letter-spacing:0.3em;font-size:13px;color:var(--gold);border-bottom:1px solid var(--gold);padding-bottom:6px;transition:gap .4s, letter-spacing .4s}
.case .cta:hover{gap:24px;letter-spacing:0.4em}
.case .cta::after{content:'→';font-family:var(--sans-jp);font-size:14px}

/* YOUTUBE */
.youtube-strip{padding:120px 48px;background:var(--ink);border-top:1px solid var(--gold-soft)}
.yt-card{
  display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center;
  max-width:1300px;margin:0 auto;padding:60px;
  background:linear-gradient(135deg,#1a0f0a 0%,#2b1818 50%,#1a0f0a 100%);
  border:1px solid rgba(255,0,0,0.18);
  position:relative;overflow:hidden;
  transition:transform .6s cubic-bezier(.7,0,.3,1), box-shadow .6s;
}
.yt-card::before{content:'';position:absolute;top:-100px;right:-100px;width:400px;height:400px;border-radius:50%;background:radial-gradient(circle,rgba(255,0,0,0.15) 0%,transparent 70%);pointer-events:none}
.yt-card:hover{transform:translateY(-6px);box-shadow:0 30px 80px rgba(255,0,0,0.2)}
.yt-left{position:relative;z-index:2}
.yt-label{display:flex;align-items:center;gap:12px;margin-bottom:30px;font-family:var(--display);font-size:11px;letter-spacing:0.4em;color:var(--paper)}
.yt-title{font-family:var(--serif-en);font-weight:300;font-size:clamp(48px,6vw,80px);line-height:1;letter-spacing:-0.02em;color:var(--paper);margin-bottom:24px}
.yt-title em{font-style:italic;color:#FF4444;font-weight:300}
.yt-desc{font-family:var(--serif-jp);font-size:15px;line-height:2;color:rgba(245,241,232,0.8);margin-bottom:36px;font-weight:300;letter-spacing:0.04em}
.yt-cta{display:flex;align-items:center;gap:24px;flex-wrap:wrap}
.yt-btn{display:inline-flex;align-items:center;padding:18px 32px;background:#FF0000;color:#fff;font-family:var(--display);font-size:13px;letter-spacing:0.4em;border-radius:50px;transition:transform .4s, background-color .4s}
.yt-card:hover .yt-btn{background:#fff;color:#FF0000;transform:scale(1.04)}
.yt-handle{font-family:var(--sans-jp);text-transform:none;font-size:11px;color:var(--gold);letter-spacing:0.3em}
.yt-right{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;position:relative;z-index:2}
.yt-thumb{aspect-ratio:16/9;border-radius:6px;position:relative;overflow:hidden;background-size:cover;background-position:center}
.yt-thumb::after{content:'▶';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:48px;height:48px;border-radius:50%;background:rgba(0,0,0,0.7);display:flex;align-items:center;justify-content:center;color:#fff;font-size:14px;padding-left:3px;opacity:0;transition:opacity .4s}
.yt-card:hover .yt-thumb::after{opacity:1}
/* YouTubeチャンネル紹介の4窓＝優先順1〜4の作品サムネイル */
.yt-thumb-1{background-image:url("https://img.youtube.com/vi/FbfWuQoAqoY/maxresdefault.jpg")}
.yt-thumb-2{background-image:url("https://img.youtube.com/vi/zwogoIGO5Vc/maxresdefault.jpg")}
.yt-thumb-3{background-image:url("https://img.youtube.com/vi/LWeY9iSR6qU/maxresdefault.jpg")}
.yt-thumb-4{background-image:url("https://img.youtube.com/vi/p87q4C8VGEs/maxresdefault.jpg")}
.yt-thumb{background-color:#0A0907}

/* PORTFOLIO */
.portfolio{padding:80px 48px 140px;background:var(--ink)}
.portfolio-head{display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:40px;margin-bottom:80px}
.portfolio-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:24px}
.work{
  position:relative;overflow:hidden;background:#0A0907;display:block;
  text-decoration:none;color:inherit;
  border:1px solid rgba(194,160,109,0.18);
  transition:transform .8s cubic-bezier(.5,0,.1,1),box-shadow .8s;
}
/* ポスター＝A判比率／動画サムネ＝16:9。画像を切らずに全面表示する */
.work--poster{aspect-ratio:1/1.414}
.work--video{aspect-ratio:16/9}
.work.span-2{grid-column:span 2}
.work.span-3{grid-column:span 3}
.work.span-4{grid-column:span 4}
.work:hover{transform:translateY(-8px);box-shadow:0 30px 70px rgba(0,0,0,0.55)}
.work .work-cover{
  position:absolute;inset:0;z-index:1;
  font-size:0;color:transparent;
  background-size:contain;background-repeat:no-repeat;background-position:center;
  background-color:#0A0907;
  filter:contrast(1.02) brightness(0.9);
  transition:filter 1s;
}
.work:hover .work-cover{filter:contrast(1.06) brightness(1.04)}
.work .work-info{position:absolute;left:24px;right:24px;bottom:22px;z-index:3;transform:translateY(20px);opacity:0;transition:transform .6s, opacity .6s}
.work:hover .work-info{transform:translateY(0);opacity:1}
.work .work-cat{font-family:var(--display);font-size:10px;letter-spacing:0.4em;color:var(--gold);margin-bottom:6px}
.work .work-title{font-family:var(--serif-jp);font-size:18px;color:var(--paper);font-weight:500;line-height:1.4;text-shadow:0 2px 12px rgba(0,0,0,0.8)}
.work .work-year{font-family:var(--display);font-size:10px;letter-spacing:0.3em;color:var(--gold);margin-top:6px;opacity:0.75}
.work::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,rgba(10,9,7,0.9) 100%);z-index:2;opacity:0;transition:opacity .6s;pointer-events:none}
.work:hover::after{opacity:1}
/* 各作品カードのカバー画像 */
/* 作品01 - A Man, A Hobby, A Whole Life（ポスター） */
.yt-cover-01{background-image:url("https://static.wixstatic.com/media/0a9631_b9c3392712844544910439be2961308a~mv2.png")}
/* 作品02 - 澄江の空 Smie's Sky（ポスター） */
.yt-cover-02{background-image:url("https://static.wixstatic.com/media/0a9631_1711ee5112424b3cab270a64ea363703~mv2.jpg")}
/* 作品03 - lAKV68K_rvk */
.yt-cover-03{background-image:url("https://img.youtube.com/vi/lAKV68K_rvk/maxresdefault.jpg")}
/* 作品04 - p87q4C8VGEs */
.yt-cover-04{background-image:url("https://img.youtube.com/vi/p87q4C8VGEs/maxresdefault.jpg")}
/* 作品05 - XEN8DWARd9Y */
.yt-cover-05{background-image:url("https://img.youtube.com/vi/XEN8DWARd9Y/maxresdefault.jpg")}
/* 作品06 - 増えちゃった zwogoIGO5Vc */
.yt-cover-06{background-image:url("https://img.youtube.com/vi/zwogoIGO5Vc/maxresdefault.jpg")}
/* 作品07 - 居酒屋・もがみ LWeY9iSR6qU */
.yt-cover-07{background-image:url("https://img.youtube.com/vi/LWeY9iSR6qU/maxresdefault.jpg")}

/* YouTubeリンク表示バッジ（編集箇所を明示） */
.work-yt-badge{
  position:absolute;top:14px;right:14px;z-index:3;
  display:inline-flex;align-items:center;gap:6px;
  padding:6px 10px;border-radius:30px;
  background:rgba(255,0,0,0.85);color:#fff;
  font-family:var(--display);font-size:9px;letter-spacing:0.2em;
  font-weight:700;
  box-shadow:0 4px 14px rgba(255,0,0,0.4);
}
.work-yt-badge svg{width:14px;height:10px;display:block}
.work .work-info .work-yt-url{
  display:block;font-family:var(--display);font-size:9px;letter-spacing:0.15em;
  color:rgba(255,255,255,0.6);margin-top:8px;word-break:break-all;
  border-top:1px dashed rgba(255,255,255,0.2);padding-top:6px;
}
.portfolio-cta{display:flex;justify-content:center;margin-top:80px}
.portfolio-cta a{display:inline-flex;align-items:center;gap:14px;padding:24px 40px;border:1px solid var(--gold);font-family:var(--display);font-size:13px;letter-spacing:0.4em;color:var(--paper);transition:background-color .4s, color .4s, gap .4s}
.portfolio-cta a:hover{background:var(--gold);color:var(--ink);gap:24px}

/* PROFILE */
.profile{padding:140px 48px;background:var(--paper);color:var(--ink);position:relative;overflow:hidden}
.profile-grid{display:grid;grid-template-columns:5fr 7fr;gap:80px;align-items:start;max-width:1300px;margin:0 auto}
.profile-portrait{position:relative;aspect-ratio:3/4;overflow:hidden;background:#1a1410}
.profile-portrait img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:contrast(1.05) saturate(0.95);transition:transform 1.4s cubic-bezier(.5,0,.1,1), filter .8s}
.profile-portrait:hover img{transform:scale(1.04);filter:contrast(1.1) saturate(1)}
.profile-portrait .portrait-overlay{position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(180deg,transparent 50%,rgba(10,9,7,0.55) 100%)}
.profile-portrait::after{content:'SHUMPEI SASAKI · DIRECTOR';position:absolute;left:24px;bottom:24px;z-index:2;font-family:var(--display);font-size:11px;letter-spacing:0.4em;color:var(--paper);border:1px solid var(--paper);padding:8px 14px;background:rgba(10,9,7,0.4);backdrop-filter:blur(4px)}
.profile-content .section-num{color:var(--gold)}
.profile-content .section-num::before{background:var(--gold)}
.profile-content h2{font-family:var(--serif-jp);font-size:clamp(32px,4vw,52px);line-height:1.3;font-weight:500;color:var(--ink);margin-bottom:20px;letter-spacing:0.04em}
.profile-content h2 em{font-family:var(--serif-en);font-style:italic;color:var(--gold);font-weight:400}
.profile-name{font-family:var(--serif-en);font-style:italic;font-size:46px;font-weight:400;color:var(--gold);margin-bottom:8px}
.profile-role{font-family:var(--sans-jp);text-transform:none;font-size:11px;letter-spacing:0.4em;color:var(--ink);margin-bottom:32px;opacity:0.6}
.profile-meta{display:grid;grid-template-columns:auto 1fr;gap:12px 24px;border-top:1px solid var(--ink);border-bottom:1px solid var(--ink);padding:24px 0;margin-bottom:36px}
.profile-meta dt{font-family:var(--display);font-size:10px;letter-spacing:0.3em;color:var(--gold);align-self:center}
.profile-meta dd{font-family:var(--serif-jp);font-size:14px;color:var(--ink);font-weight:400}
.profile-meta dd a{color:var(--ink);border-bottom:1px solid rgba(10,9,7,0.3)}
.profile-bio{font-family:var(--serif-jp);font-size:15px;line-height:2.05;color:var(--ink);font-weight:300;letter-spacing:0.04em;margin-bottom:36px}
.profile-bio p{margin-bottom:14px;text-indent:1em}
/* 数字実績ブロック */
.profile-stats{
  display:grid;grid-template-columns:repeat(4,1fr);gap:14px;
  margin:8px 0 36px;padding:24px 0;
  border-top:1px solid var(--ink);border-bottom:1px solid var(--ink);
}
.profile-stats .stat{display:flex;flex-direction:column;gap:6px}
.profile-stats .stat-num{
  font-family:var(--serif-en);font-style:italic;font-weight:400;
  font-size:42px;line-height:1;color:var(--gold);letter-spacing:-0.02em;
}
.profile-stats .stat-num small{font-size:18px;font-style:italic;font-weight:400;margin-left:2px}
.profile-stats .stat-label{
  font-family:var(--display);font-size:9px;letter-spacing:0.25em;color:var(--ink);opacity:0.65;
}
.profile-stats .stat-sub{
  font-family:var(--serif-jp);font-size:11px;color:var(--ink);opacity:0.7;font-weight:400;line-height:1.4;
}

.profile-extra{display:flex;flex-direction:column;gap:14px;margin-bottom:36px;padding:24px;background:rgba(194,160,109,0.1);border-left:3px solid var(--gold)}
.profile-extra-h{font-family:var(--display);font-size:11px;letter-spacing:0.3em;color:var(--gold)}
.profile-extra p{font-family:var(--serif-jp);font-size:14px;line-height:1.95;color:var(--ink);font-weight:300}
.profile-awards-h{font-family:var(--display);font-size:11px;letter-spacing:0.4em;color:var(--gold);margin-bottom:16px}
.profile-awards ul{list-style:none}
.profile-awards li{font-family:var(--serif-jp);font-size:13px;line-height:1.5;color:var(--ink);padding:14px 0;border-bottom:1px solid rgba(10,9,7,0.15);font-weight:400;display:grid;grid-template-columns:24px 1fr auto;gap:12px;align-items:center}
.profile-awards li::before{content:'🏆';color:var(--gold);font-size:14px}
.profile-awards li span{font-family:var(--display);font-size:10px;letter-spacing:0.3em;color:var(--gold);white-space:nowrap}
.profile-awards li.profile-award-featured{margin-top:12px;padding:22px 20px;border-left:2px solid var(--gold);border-bottom:1px solid rgba(194,160,109,0.3);background:rgba(194,160,109,0.09);font-size:18px;line-height:1.6}
.profile-award-featured .profile-award-detail strong{display:block;font-family:inherit;font-size:inherit;line-height:inherit;font-weight:500;color:var(--ink)}
.profile-award-featured .profile-award-detail small{display:block;margin-top:6px;font-family:var(--serif-jp);font-size:11px;font-weight:400;line-height:1.8;color:rgba(10,9,7,0.65)}
.profile-awards li.profile-award-featured>span{font-size:12px;letter-spacing:0.2em}
.awards-foot{font-family:var(--sans-jp);font-size:11px;color:var(--ink);opacity:0.6;margin-top:14px;line-height:1.7;font-weight:400}
/* NHK時代の担当番組（年表） */
.nhk-works{margin-top:38px;padding-top:30px;border-top:1px solid rgba(10,9,7,0.15)}
.nhk-works-h{font-family:var(--display);font-size:11px;letter-spacing:0.4em;color:var(--gold);margin-bottom:6px}
.nhk-works-sub{font-family:var(--sans-jp);font-size:11px;color:rgba(10,9,7,0.5);font-weight:300;letter-spacing:0.03em;margin-bottom:18px}
.nhk-list{list-style:none;display:flex;flex-direction:column}
.nhk-list li{
  display:grid;grid-template-columns:54px 1fr;gap:14px;align-items:baseline;
  padding:13px 0;border-bottom:1px solid rgba(10,9,7,0.12);
}
.nhk-year{
  font-family:var(--serif-en);font-style:italic;font-weight:400;
  font-size:18px;color:var(--gold);line-height:1.3;
}
.nhk-title{
  display:block;font-family:var(--serif-jp);font-size:13.5px;font-weight:500;
  color:var(--ink);line-height:1.6;letter-spacing:0.02em;
}
.nhk-meta{
  display:block;margin-top:5px;
  font-family:var(--sans-jp);font-size:11px;font-weight:300;
  color:rgba(10,9,7,0.6);letter-spacing:0.02em;line-height:1.7;
}
.nhk-tag{
  display:inline-block;margin-left:7px;padding:2px 7px;
  font-family:var(--display);font-size:8.5px;letter-spacing:0.18em;
  border:1px solid var(--gold);color:var(--gold);
  vertical-align:2px;white-space:nowrap;
}
.nhk-foot{
  margin-top:14px;font-family:var(--sans-jp);font-size:11px;
  color:rgba(10,9,7,0.55);font-weight:300;line-height:1.75;
}
.nhk-foot strong{color:var(--gold-deep,#8B6F3D);font-weight:500}
.profile-onair{margin-top:40px;padding:24px;background:#0A0907;color:var(--paper);display:flex;flex-direction:column;gap:10px}
.profile-onair-h{font-family:var(--display);font-size:11px;letter-spacing:0.4em;color:var(--gold)}
.profile-onair-program{font-family:var(--serif-jp);font-size:15px;color:var(--paper);font-weight:500;line-height:1.6}
.profile-onair-credit{font-family:var(--sans-jp);font-size:11px;color:rgba(245,241,232,0.7)}

/* ADVISOR */
.advisor{margin-top:100px;padding:60px;background:#0A0907;color:var(--paper);display:grid;grid-template-columns:280px 1fr;gap:60px;align-items:start;max-width:1300px;margin-left:auto;margin-right:auto;position:relative;overflow:hidden}
.advisor::before{content:'';position:absolute;top:-80px;right:-80px;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(194,160,109,0.15) 0%,transparent 70%);pointer-events:none}
.advisor-portrait{width:280px;height:340px;position:relative;overflow:hidden;display:flex;align-items:flex-end;justify-content:flex-start;padding:24px;background:linear-gradient(180deg,#3a2f1e 0%,#0A0907 100%)}
.advisor-portrait img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:contrast(1.05) saturate(0.85);z-index:0;transition:transform 1.2s cubic-bezier(.5,0,.1,1), filter .8s}
.advisor:hover .advisor-portrait img{transform:scale(1.05);filter:contrast(1.1) saturate(1)}
.advisor-portrait::after{content:'';position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(circle at 50% 30%,transparent 0%,rgba(10,9,7,0.4) 100%),linear-gradient(180deg,transparent 50%,rgba(10,9,7,0.85) 100%)}
.advisor-portrait .portrait-frame-meta{position:absolute;left:24px;bottom:24px;z-index:2;font-family:var(--display);font-size:10px;letter-spacing:0.4em;color:var(--paper);border:1px solid rgba(245,241,232,0.4);padding:6px 10px;background:rgba(10,9,7,0.5);backdrop-filter:blur(4px)}
.advisor-content{padding-top:8px;position:relative;z-index:1}
.advisor-label{font-family:var(--display);font-size:11px;letter-spacing:0.4em;color:var(--gold);margin-bottom:18px;display:flex;align-items:center;gap:14px}
.advisor-label::before{content:'';width:40px;height:1px;background:var(--gold)}
.advisor-name{font-family:var(--serif-en);font-style:italic;font-size:42px;font-weight:400;color:var(--gold);margin-bottom:4px;letter-spacing:-0.01em}
.advisor-name-jp{font-family:var(--serif-jp);font-size:24px;color:var(--paper);font-weight:500;margin-bottom:8px;letter-spacing:0.06em}
.advisor-title{font-family:var(--serif-jp);font-size:13px;color:var(--gold);font-weight:400;margin-bottom:24px;line-height:1.7}
.advisor-bio{font-family:var(--serif-jp);font-size:13px;line-height:2;color:rgba(245,241,232,0.85);font-weight:300;letter-spacing:0.04em}
.advisor-bio p{margin-bottom:12px}
.advisor-bio p.lead{font-size:13px;color:rgba(245,241,232,0.85);font-weight:300}
.advisor-tags{display:flex;flex-wrap:wrap;gap:8px;margin:24px 0}
.advisor-tag{font-family:var(--display);font-size:9px;letter-spacing:0.3em;color:var(--gold);border:1px solid var(--gold-soft);padding:6px 12px;border-radius:30px}

/* MESSAGE */
.message{background:var(--paper);color:var(--ink);padding:100px 48px 140px;position:relative}
.message::before{content:'"';position:absolute;top:30px;left:48px;font-family:var(--serif-en);font-size:240px;color:var(--gold);line-height:0.6;font-style:italic;font-weight:300;opacity:0.4}
.message .content{max-width:880px;margin:0 auto;position:relative;z-index:1}
.message .label{font-family:var(--display);font-size:12px;letter-spacing:0.4em;color:var(--gold);margin-bottom:30px;display:flex;align-items:center;gap:14px}
.message .label::before{content:'';width:40px;height:1px;background:var(--gold)}
.message h2{font-family:var(--serif-jp);font-size:clamp(28px,4vw,46px);line-height:1.7;font-weight:500;letter-spacing:0.04em;margin-bottom:50px;color:var(--ink)}
.message h2 em{font-style:normal;color:var(--gold)}
.message p{font-family:var(--serif-jp);font-size:17px;line-height:2.4;color:var(--ink);margin-bottom:24px;letter-spacing:0.04em;font-weight:300}
.message .sig{margin-top:80px;display:flex;align-items:center;gap:30px;border-top:1px solid var(--ink);padding-top:30px;font-family:var(--serif-jp);font-size:14px}
.message .sig-name{font-family:var(--serif-en);font-size:32px;font-style:italic;color:var(--gold);font-weight:400}

/* TAGLINE */
.tagline{padding:120px 48px 50px;text-align:center;background:var(--ink);position:relative;overflow:hidden}
.tagline h2{font-family:var(--serif-en);font-style:italic;font-weight:300;font-size:clamp(26px,4.2vw,58px);line-height:1.4;letter-spacing:-0.01em;color:var(--paper);max-width:1100px;margin:0 auto}
.tagline h2 .accent{color:var(--gold)}
.tagline .jp{font-family:var(--serif-jp);font-size:14px;color:var(--gold);letter-spacing:0.28em;line-height:2;margin-top:22px;font-weight:300}
.legal-link{margin-top:70px;padding-top:44px;border-top:1px solid rgba(194,160,109,0.22);max-width:560px;margin-left:auto;margin-right:auto}
.legal-link a{
  display:inline-flex;align-items:center;justify-content:center;gap:12px;
  font-family:var(--serif-jp);font-size:15px;font-weight:400;
  color:var(--gold);letter-spacing:0.12em;text-decoration:none;
  border:1px solid var(--gold-soft);padding:17px 34px;
  transition:color .45s,border-color .45s,background .45s,transform .45s;
}
.legal-link a::after{content:'→';font-family:var(--sans-jp);font-size:14px;transition:transform .45s}
.legal-link a:hover{
  color:var(--ink);background:var(--gold);border-color:var(--gold);
  transform:translateY(-3px);
}
.legal-link a:hover::after{transform:translateX(5px)}

/* CONTACT */
.contact{padding:140px 48px;background:#06050B;border-top:1px solid var(--gold-soft)}
.contact-head{max-width:880px;margin:0 auto 70px;text-align:center}
.contact-head .section-num{justify-content:center}
.contact-head .section-num::before{background:var(--gold)}
.contact-head .section-h{margin-bottom:24px}
.contact-lead{font-family:var(--serif-jp);font-size:16px;line-height:2.1;color:rgba(245,241,232,0.8);font-weight:300;letter-spacing:0.04em}
.contact-lead em{color:var(--gold);font-style:normal;font-weight:500}
.form-placeholder{
  max-width:780px;margin:0 auto;
  border:1px dashed var(--gold-soft);
  background:rgba(194,160,109,0.04);
  min-height:680px;
  display:flex;align-items:center;justify-content:center;
  position:relative;
}
.form-placeholder-inner{text-align:center;color:rgba(245,241,232,0.4);display:flex;flex-direction:column;align-items:center;gap:18px}
.form-placeholder-icon{font-size:46px;color:var(--gold-soft)}
.form-placeholder-text strong{font-family:var(--display);font-size:14px;letter-spacing:0.4em;color:var(--gold);display:block;margin-bottom:10px}
.form-placeholder-text span{font-family:var(--serif-jp);font-size:13px;line-height:1.9;color:rgba(245,241,232,0.5);font-weight:300}

/* FOOTER */
footer{padding:100px 48px 60px;background:#06050B;border-top:1px solid var(--gold-soft)}
footer .row{display:grid;grid-template-columns:1.2fr 1fr 1fr 1fr;gap:48px;margin-bottom:80px}
footer h4{font-family:var(--display);font-size:12px;letter-spacing:0.3em;color:var(--gold);margin-bottom:24px}
footer .brand{display:flex;align-items:center;gap:12px;margin-bottom:20px}
footer .brand svg{width:40px;height:40px;display:block}
footer .brand .brand-text{font-family:'Bebas Neue',sans-serif;font-size:22px;letter-spacing:0.18em;color:var(--paper);font-weight:700}
footer p,footer li{font-family:var(--sans-jp);font-size:13px;line-height:2;color:rgba(245,241,232,0.7);font-weight:300}
footer ul{list-style:none}
footer ul a:hover{color:var(--gold)}
footer .copy{border-top:1px solid var(--gold-soft);padding-top:30px;font-family:var(--display);font-size:11px;letter-spacing:0.3em;color:var(--gold);display:flex;justify-content:space-between}

/* FLOAT CTA  ※ JSで document.body 直下に逃がして viewport 追従させる */
/* メニューを開いている間はフロートCTAを隠す（項目に重なるため） */
body.fc-menu-open .float-cta,
body.fc-menu-open .float-cta-detached,
body.fc-menu-open a[data-fc-cta="1"]{
  opacity:0 !important;pointer-events:none !important;
  visibility:hidden !important;
  transform:translateY(20px) !important;
}

.float-cta,
body > .float-cta-detached{
  position:fixed !important;bottom:30px;right:30px;z-index:99999;
  background:#C2A06D;color:#0A0907;
  padding:20px 32px;border-radius:50px;
  font-family:'Shippori Mincho B1','Noto Serif JP',serif;font-weight:500;font-size:14px;letter-spacing:0.1em;
  display:flex;align-items:center;gap:14px;text-decoration:none;
  box-shadow:0 12px 40px rgba(194,160,109,0.4);
  transition:transform .4s cubic-bezier(.7,0,.3,1), box-shadow .4s;
  pointer-events:auto;
}
.float-cta:hover,
body > .float-cta-detached:hover{transform:translateY(-4px) scale(1.04);box-shadow:0 20px 50px rgba(194,160,109,0.55)}
.float-cta::after,
body > .float-cta-detached::after{content:'→';font-size:18px;display:inline-block}
@media (max-width:768px){
  body > .float-cta-detached{bottom:18px;right:18px;left:auto;padding:10px 18px;font-size:13px;border-radius:40px}
  body > .float-cta-detached::after{font-size:16px}
}

/* REVEAL */
.reveal{opacity:0;transform:translateY(40px);transition:opacity 1s cubic-bezier(.5,0,.1,1), transform 1s cubic-bezier(.5,0,.1,1)}
.reveal.in{opacity:1;transform:translateY(0)}

/* TABLET */
@media (max-width: 1024px){
  .themes{padding:100px 32px}
  .themes-grid{grid-template-columns:repeat(2,1fr)}
  nav.top{padding:20px 32px}
  nav.top ul{gap:24px;font-size:12px}
  .hero{padding:110px 28px 80px}
  .hero-grid{grid-template-columns:0.8fr 1.42fr;gap:36px}
  .hero-grid{gap:40px}
  section, .reel, .youtube-strip, .portfolio, .profile, .contact{padding:120px 32px}
  .case{padding:60px 40px}
  .case .case-no{font-size:64px}
  .case h3{font-size:22px}
  .message{padding:120px 32px}
  .message::before{font-size:200px;top:50px;left:32px}
  .portfolio-grid{grid-template-columns:repeat(4,1fr);gap:18px}
  .work.span-3, .work.span-4, .work.span-2{grid-column:span 2}
  .profile-grid{grid-template-columns:1fr 1.5fr;gap:50px}
  .yt-card{grid-template-columns:1fr 1fr;gap:40px;padding:50px}
  .yt-title{font-size:54px}
  .advisor{grid-template-columns:240px 1fr;gap:40px;padding:50px}
  .advisor-portrait{width:240px;height:300px}
  footer{padding:90px 32px 50px}
  footer .row{grid-template-columns:1fr 1fr;gap:40px}
}

/* MOBILE */
@media (max-width: 768px){
  .fc-app{font-size:14px}
  nav.top{padding:14px 20px;background:rgba(10,9,7,0.85);backdrop-filter:blur(8px);mix-blend-mode:normal}
  nav.top .logo svg{width:24px;height:44px}
  nav.top .logo .logo-text{font-size:17px;letter-spacing:0.08em} nav.top .logo .logo-owner{font-size:11px;letter-spacing:0.2em}
  nav.top ul{display:flex;flex-direction:column;gap:0;position:fixed;top:var(--fc-navh,60px);left:0;right:0;background:#0A0907;padding:14px 20px 26px;border-top:1px solid var(--gold-soft);transform:translateY(-120%);transition:transform .4s cubic-bezier(.7,0,.3,1);pointer-events:none;max-height:calc(100vh - var(--fc-navh,60px));overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
  nav.top ul{max-height:calc(100dvh - var(--fc-navh,60px))}
  nav.top ul li.nav-div{
    width:44%;height:1px;margin:12px auto;padding:0 !important;
    background:rgba(194,160,109,0.35);border-bottom:none !important;
    flex:0 0 auto;
  }
  nav.top ul a.nav-page{display:block;text-align:center;margin:3px 0;padding:11px 14px}
  nav.top ul.is-open{transform:translateY(0);pointer-events:auto}
  nav.top ul li{border-bottom:1px solid rgba(245,241,232,0.1);padding:8px 0}
  nav.top ul li:last-child{border-bottom:none}
  nav.top ul a{display:block;font-size:13.5px;padding:8px 14px}
  .nav-toggle{display:flex;flex-direction:column;justify-content:center;align-items:center;width:36px;height:36px;border:none;background:transparent;gap:5px;padding:0}
  .nav-toggle span{width:22px;height:1px;background:var(--paper);transition:transform .4s, opacity .3s}
  .nav-toggle.is-open span:nth-child(1){transform:translateY(6px) rotate(45deg)}
  .nav-toggle.is-open span:nth-child(2){opacity:0}
  .nav-toggle.is-open span:nth-child(3){transform:translateY(-6px) rotate(-45deg)}

  /* スマホ：ヒーローを上に詰め、動画を見出し（記録映画に）の直下へ */
  .hero{padding:104px 0 60px;min-height:auto}
  .hero-grid{
    display:flex;flex-direction:column;gap:30px;text-align:center;
  }
  /* .hero-text を透過させ、見出し→動画→リード文 の順に並べ替える */
  .hero-text{display:contents}
  .hero h1{order:1;padding:0 20px}
  .hero-video{order:2}
  .hero .lead{order:3;padding:0 20px}
  .hero h1{font-size:clamp(32px,11.5vw,50px);line-height:1.38;margin-bottom:26px;text-align:center;letter-spacing:0.01em}
  .hero h1 em{font-size:12px;letter-spacing:0.04em;line-height:1.65;margin-top:16px;white-space:normal;text-align:center}
  .hero .lead{font-size:14.5px;line-height:2.05;margin-left:auto;margin-right:auto;text-align:center}
  .hero-video{margin:0;width:100%;border:0;box-shadow:none}
  .hero-video::before{inset:-10% -6%;filter:blur(20px)}
  .hero-video-meta{
    display:flex;bottom:-36px;font-size:14px;letter-spacing:0.5em;text-indent:0.5em;
  }
  /* コントロールはタッチ端末では数秒で自動的に消える（動画タップで再表示） */
  .video-ctrl{
    left:12px;right:12px;bottom:10px;gap:8px;padding:7px 10px;
    opacity:0;transform:translateY(6px);pointer-events:none;
  }
  .video-ctrl.is-visible{opacity:1;transform:translateY(0);pointer-events:auto}
  .vc-btn{width:28px;height:28px}
  .vc-btn svg{width:14px;height:14px}
  .vc-time{font-size:9px;letter-spacing:0.08em}
  .scroll-hint{display:none}

  .awards{padding:30px 0}
  .awards-label{font-size:9px;letter-spacing:0.4em;margin-bottom:20px;padding:0 20px;line-height:1.5}
  .awards-track{gap:36px;animation-duration:30s}
  .award-item{gap:14px;padding:0 16px}
  .award-item img.laurel-img{height:80px}
  .award-item .award-name{font-size:13px}
  .award-item .award-meta{font-size:9px;letter-spacing:0.25em}
  .award-item .award-sub{font-size:9px}
  .awards::before,.awards::after{width:36px}

  section, .reel, .youtube-strip, .portfolio, .profile, .contact{padding:80px 20px}
  .section-num{font-size:10px;letter-spacing:0.3em}
  .section-num::before{width:28px}
  .section-h{font-size:30px;line-height:1.3;margin-bottom:32px}
  .services-intro{font-size:14px;line-height:2;margin-bottom:50px}
  .reel-meta{flex-direction:column;align-items:flex-start;gap:18px;margin-bottom:30px}
  .reel-caption{font-size:13px;max-width:none}
  .reel-frame-meta{font-size:9px;letter-spacing:0.3em;flex-wrap:wrap;gap:8px}

  .yt-card{grid-template-columns:1fr;padding:28px 18px;gap:24px;overflow:hidden}
  .yt-label{font-size:9px;letter-spacing:0.3em;margin-bottom:18px;flex-wrap:wrap}
  .yt-title{font-size:clamp(22px,7vw,30px);line-height:1.15;margin-bottom:18px;word-break:break-word;overflow-wrap:anywhere}
  .yt-desc{font-size:13px;margin-bottom:24px;line-height:1.9}
  .yt-cta{gap:14px}
  .yt-btn{padding:14px 22px;font-size:11px;letter-spacing:0.3em}
  .yt-handle{font-size:9px;letter-spacing:0.2em}

  .case-grid{grid-template-columns:1fr;border:1px solid var(--gold-soft)}
  .case{padding:48px 24px}
  .case:not(:last-child){border-right:none;border-bottom:1px solid var(--gold-soft)}
  .case--feature{border-top:1px solid var(--gold-soft)}
  .case .case-no{font-size:54px;margin-bottom:20px}
  .case h3{font-size:19px;line-height:1.65}
  .case p{font-size:13px;line-height:1.95;margin-bottom:24px}
  .case .stamp{top:20px;right:20px;font-size:9px;padding:5px 10px}
  .plan-list{margin:22px 0 14px}
  .plan-row{padding:15px 0}
  .plan-price{font-size:24px}
  .plan-name{font-size:13.5px}
  .plan-spec{font-size:11px;margin-top:6px}
  .price-note{font-size:11px;line-height:1.85}
  .price-foot{font-size:11px;text-align:left;margin-top:16px}
  .themes{padding:56px 20px}
  .themes-grid{grid-template-columns:1fr 1fr;gap:8px}
  .theme-card{padding:14px 12px 15px;border-left-width:2px}
  .theme-cat{font-size:12.5px;margin-bottom:9px;padding-bottom:6px;letter-spacing:0.05em;line-height:1.45}
  .theme-cat::after{width:18px;height:2px}
  .theme-desc{font-size:10.5px;line-height:1.75}
  .themes-head{margin-bottom:26px}
  .themes-lead{font-size:13px;line-height:1.95}
  .themes-foot{font-size:12.5px;line-height:1.95;margin-top:26px;padding-top:20px}
  .client-works{padding:56px 24px 64px}
  .client-grid{grid-template-columns:1fr;gap:16px}
  .client-card{padding:28px 22px}
  .client-no{font-size:28px;margin-bottom:14px}
  .client-client{font-size:14px}
  .client-card p{font-size:12.5px;line-height:1.95}
  .client-lead{font-size:13px;line-height:2}
  .news{padding:40px 24px}
  .news-list a{grid-template-columns:1fr auto;gap:8px 14px;padding:16px 4px}
  .news-date{grid-column:1/-1;font-size:10px}
  .news-title{font-size:13.5px}
  .news-tag{font-size:8px;padding:2px 7px;margin-right:8px}
  /* all-in-one mobile */
  .all-in-one{padding:24px 22px;gap:14px;margin-bottom:50px}
  .all-in-one-flow{font-size:15px;gap:10px;letter-spacing:0.12em}
  .all-in-one-flow .dot{font-size:13px}
  .all-in-one-text{font-size:12.5px;line-height:1.95}

  .message{padding:80px 20px}
  .message::before{font-size:120px;top:24px;left:20px}
  .message h2{font-size:24px;line-height:1.6;margin-bottom:32px}
  .message p{font-size:14px;line-height:2.1;margin-bottom:18px}
  .message .sig{flex-direction:column;align-items:flex-start;gap:14px;margin-top:50px}
  .message .sig-name{font-size:26px}

  .portfolio-head{flex-direction:column;align-items:flex-start;gap:20px;margin-bottom:50px}
  .portfolio-grid{grid-template-columns:1fr;gap:14px}
  .work, .work.span-3, .work.span-4, .work.span-2{grid-column:auto}
  .work--poster{aspect-ratio:1/1.414}
  .work--video{aspect-ratio:16/9}
  .work .work-info{left:18px;right:18px;bottom:18px}
  .work .work-info{transform:translateY(0);opacity:1;background:linear-gradient(180deg,transparent,rgba(10,9,7,0.85) 60%);left:0;right:0;bottom:0;padding:20px}
  .work::after{opacity:0.7}
  .work .work-cat{font-size:9px;letter-spacing:0.3em}
  .work .work-title{font-size:16px;line-height:1.4}
  .work .work-year{font-size:9px}
  .portfolio-cta{margin-top:50px}
  .portfolio-cta a{padding:18px 28px;font-size:11px;letter-spacing:0.3em}

  .profile-grid{grid-template-columns:1fr;gap:40px}
  .profile-portrait{aspect-ratio:4/5;max-height:520px}
  .profile-portrait::after{font-size:9px;letter-spacing:0.3em;padding:6px 10px;left:16px;bottom:16px}
  .profile-content h2{font-size:26px;line-height:1.4;margin-bottom:16px}
  .profile-name{font-size:34px}
  .profile-role{font-size:10px;letter-spacing:0.3em;margin-bottom:24px}
  .profile-meta{grid-template-columns:1fr;gap:4px;padding:18px 0;margin-bottom:24px}
  .profile-meta dt{margin-top:8px;font-size:9px;letter-spacing:0.25em}
  .profile-meta dd{font-size:13px}
  .profile-stats{grid-template-columns:repeat(2,1fr);gap:18px;padding:20px 0}
  .profile-stats .stat-num{font-size:34px}
  .profile-stats .stat-label{font-size:8.5px;letter-spacing:0.2em}
  .profile-stats .stat-sub{font-size:10px}
  .profile-bio{font-size:13px;line-height:2;margin-bottom:24px}
  .profile-bio p{text-indent:0.8em}
  .profile-extra{padding:18px;margin-bottom:24px}
  .profile-extra-h{font-size:9px;letter-spacing:0.25em}
  .profile-extra p{font-size:13px;line-height:1.95}
  .profile-awards-h{font-size:10px;letter-spacing:0.3em}
  .profile-awards li{grid-template-columns:18px 1fr;gap:8px;padding:12px 0;font-size:12px;line-height:1.5}
  .profile-awards li::before{font-size:13px}
  .profile-awards li span{grid-column:1/-1;font-size:9px;padding-left:26px;color:var(--gold);opacity:0.85}
  .profile-awards li.profile-award-featured{padding:18px 14px;font-size:16px;row-gap:7px}
  .profile-award-featured .profile-award-detail small{font-size:10px;line-height:1.8}
  .profile-awards li.profile-award-featured>span{grid-column:2;padding-left:0;font-size:11px}
  .awards-foot{font-size:10px;line-height:1.7}
  .nhk-works{margin-top:28px;padding-top:22px}
  .nhk-works-h{font-size:10px;letter-spacing:0.3em}
  .nhk-works-sub{font-size:10px;margin-bottom:14px}
  .nhk-list li{grid-template-columns:44px 1fr;gap:10px;padding:11px 0}
  .nhk-year{font-size:15px}
  .nhk-title{font-size:12.5px;line-height:1.55}
  .nhk-meta{font-size:10px;line-height:1.65;margin-top:4px}
  .nhk-tag{font-size:8px;padding:1px 6px;margin-left:5px}
  .nhk-foot{font-size:10px;line-height:1.65}
  .profile-onair{padding:18px;margin-top:28px}
  .profile-onair-h{font-size:10px;letter-spacing:0.3em}
  .profile-onair-program{font-size:14px;line-height:1.55}
  .profile-onair-credit{font-size:10px}

  .advisor{grid-template-columns:1fr;gap:32px;padding:36px 24px;margin-top:60px}
  .advisor-portrait{width:100%;height:auto;aspect-ratio:4/5;max-height:420px}
  .advisor-name{font-size:30px}
  .advisor-name-jp{font-size:20px;margin-bottom:6px}
  .advisor-title{font-size:12px;line-height:1.7;margin-bottom:20px}
  .advisor-tags{gap:6px;margin:18px 0}
  .advisor-tag{font-size:8px;letter-spacing:0.2em;padding:5px 10px}
  .advisor-bio{font-size:12px;line-height:1.95}
  .advisor-bio p{margin-bottom:10px}
  .advisor-bio p.lead{font-size:12px}

  .tagline{padding:80px 20px}
  .tagline h2{font-size:34px;line-height:1.3}
  .tagline .jp{font-size:12px;letter-spacing:0.18em;line-height:1.95;margin-top:20px}

  .contact-head{margin-bottom:48px}
  .contact-lead{font-size:13px;line-height:1.95}
  .form-placeholder{min-height:560px}

  footer{padding:60px 20px 40px}
  footer .row{grid-template-columns:1fr;gap:36px;margin-bottom:50px}
  footer .brand svg{width:32px;height:32px}
  footer .brand .brand-text{font-size:18px;letter-spacing:0.14em}
  footer h4{font-size:10px;letter-spacing:0.25em;margin-bottom:14px}
  footer p,footer li{font-size:12px;line-height:1.9}
  footer .copy{flex-direction:column;gap:12px;text-align:center;font-size:9px;letter-spacing:0.25em;padding-top:24px}

  .float-cta{bottom:18px;right:18px;left:18px;justify-content:center;padding:16px 22px;font-size:13px;border-radius:40px}
  .float-cta::after{font-size:16px}

  .fc-app::before{opacity:0.05}
}

/* XS（小型スマホ ≤480px）*/
@media (max-width: 480px){
  .fc-app{font-size:13.5px}
  .hero{padding:90px 0 50px}
  .hero-text{padding:0 18px}
  .hero h1{font-size:clamp(30px,11.2vw,44px);line-height:1.38;letter-spacing:0.01em}
  .hero h1 em{font-size:11px;letter-spacing:0.02em;line-height:1.6}
  .hero .lead{font-size:13.5px;line-height:2}
  .video-ctrl{left:8px;right:8px;bottom:8px;gap:6px;padding:6px 8px}
  .vc-btn{width:26px;height:26px}
  .vc-btn svg{width:13px;height:13px}
  .vc-time{display:none}
  .hero-video-meta{bottom:-32px;font-size:12px;letter-spacing:0.44em;text-indent:0.44em}
  .section-h{font-size:24px;line-height:1.35;margin-bottom:28px}
  .services-intro{font-size:13px;margin-bottom:40px}
  .case{padding:40px 20px}
  .case .case-no{font-size:42px}
  .case h3{font-size:17px}
  .case p{font-size:12.5px}
  .plan-price{font-size:22px}
  .plan-name{font-size:13px}
  .yt-card{padding:24px 14px;gap:22px}
  .yt-title{font-size:clamp(20px,6.6vw,26px);line-height:1.15}
  .yt-desc{font-size:12.5px}
  .work .work-info{padding:14px}
  .work .work-cat{font-size:8px}
  .work .work-title{font-size:14px}
  .work .work-year{font-size:8px}
  .award-item img.laurel-img{height:64px}
  .award-item .award-name{font-size:12px}
  .themes{padding:48px 16px}
  .themes-grid{gap:7px}
  .theme-card{padding:11px 10px}
  .theme-cat{font-size:11.5px;margin-bottom:8px;padding-bottom:5px}
  .theme-cat::after{width:15px}
  .theme-desc{font-size:9.5px;line-height:1.7}
  .profile{padding:60px 18px}
  .profile-name{font-size:26px}
  .profile-content h2{font-size:22px}
  .profile-bio{font-size:12.5px;line-height:1.95}
  .profile-extra p,.profile-extra-h{font-size:12px}
  .profile-awards li{font-size:11.5px}
  .nhk-list li{grid-template-columns:38px 1fr;gap:8px}
  .nhk-year{font-size:14px}
  .nhk-title{font-size:12px}
  .nhk-meta{font-size:9.5px}
  .advisor{padding:28px 18px;gap:24px}
  .advisor-name{font-size:24px}
  .advisor-name-jp{font-size:18px}
  .advisor-bio{font-size:11.5px}
  .advisor-bio p.lead{font-size:11.5px}
  .advisor-tag{font-size:8px;padding:4px 8px}
  .tagline{padding:60px 18px}
  .tagline h2{font-size:26px;line-height:1.35}
  .tagline .jp{font-size:11px;letter-spacing:0.12em;line-height:1.9}
  .legal-link{margin-top:44px;padding-top:30px;max-width:100%;padding-left:18px;padding-right:18px}
  .legal-link a{font-size:13.5px;letter-spacing:0.08em;padding:15px 20px;width:100%;gap:8px}
  .message{padding:60px 18px}
  .message::before{font-size:96px;top:18px;left:18px}
  .message h2{font-size:20px;line-height:1.55;margin-bottom:24px}
  .message p{font-size:12.5px;line-height:2}
  .reel{padding:60px 18px}
  .youtube-strip{padding:60px 18px}
  .portfolio{padding:60px 18px}
  section{padding:60px 18px}
}

@media (min-width: 769px){.nav-toggle{display:none}}
@media (hover: none) and (pointer: coarse){
  .work .work-info{transform:translateY(0);opacity:1}
  .work::after{opacity:0.7}
  a, button, .submit-btn, .cta, .yt-btn, .float-cta, .nav-toggle{min-height:44px}
}
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{animation-duration:0.01ms !important;transition-duration:0.01ms !important}
  .fc-app::before{animation:none}
  .awards-track{animation:none;transform:none}
  .hero h1{opacity:1;transform:none;animation:none}
  .hero h1 em,.hero .lead,.scroll-hint,.hero-video-meta{opacity:1;animation:none}
  .hero-video{opacity:1;transform:none;filter:none;animation:none}
  .hero-video-meta{opacity:1;animation:none}
  .scroll-hint::after{animation:none}
}
@supports (padding: max(0px)){
  nav.top{padding-left:max(20px,env(safe-area-inset-left));padding-right:max(20px,env(safe-area-inset-right))}
  .float-cta{bottom:max(18px,env(safe-area-inset-bottom))}
}


/* ============== V4 STABLE：チラチラ解消／ホバー演出のみ ============== */

.fc-app{position:relative;overflow:hidden}

/* リビール演出（一度だけ・スクロール検知で発火） */
.fc-app .reveal{
  opacity:0;transform:translateY(50px);
  transition:opacity 1.2s cubic-bezier(.5,0,.1,1),transform 1.2s cubic-bezier(.5,0,.1,1);
}
.fc-app .reveal.in{opacity:1;transform:translateY(0)}

/* ヒーロー文字カスケード（一度だけ・ロード時） */
.fc-app .hero h1 .char{
  display:inline-block;
  opacity:0;transform:translateY(40px);
  animation:charRise 1.0s cubic-bezier(.5,0,.1,1) both;
}
@keyframes charRise{
  to{opacity:1;transform:translateY(0)}
}

/* ヒーロー動画：枠線・シャドウなし（背景と同化させる） */
.fc-app .hero-video{border:0 !important;box-shadow:none !important;background:transparent !important}

/* タグライン："creativity" 静的な金色グラデーション（揺れなし） */
.fc-app .tagline h2 .accent{
  background:linear-gradient(120deg,#9A7F4E 0%,#E5C896 50%,#9A7F4E 100%);
  -webkit-background-clip:text;background-clip:text;
  color:transparent;-webkit-text-fill-color:transparent;
}

/* プロフィール写真：ホバー時のみゆっくりズーム（継続なし） */
.fc-app .profile-portrait img{
  transition:transform 2s cubic-bezier(.5,0,.1,1),filter 1.5s;
  filter:contrast(1.05) saturate(0.95);
}
.fc-app .profile-portrait:hover img{
  transform:scale(1.06);
  filter:contrast(1.1) saturate(1.05);
}

/* アドバイザー写真：ホバー時のみ */
.fc-app .advisor-portrait img{
  transition:transform 2s cubic-bezier(.5,0,.1,1),filter 1.5s;
  filter:contrast(1.05) saturate(0.85);
}
.fc-app .advisor:hover .advisor-portrait img{
  transform:scale(1.05);
  filter:contrast(1.1) saturate(0.95);
}

/* 受賞ローレル：ホバー時のみ拡大 */
.fc-app .award-item{transition:transform .8s cubic-bezier(.5,0,.1,1),filter .8s}
.fc-app .award-item:hover{
  transform:scale(1.10);
  filter:brightness(1.2) drop-shadow(0 12px 24px rgba(194,160,109,0.4));
}

/* YouTubeカード：ホバー時のみ */
.fc-app .yt-card{transition:transform .8s cubic-bezier(.5,0,.1,1),box-shadow .8s,border-color .8s}
.fc-app .yt-card:hover{
  transform:translateY(-6px);
  border-color:rgba(255,0,0,0.45);
  box-shadow:0 40px 120px rgba(255,0,0,0.22);
}
/* YouTubeカードの内側グロウは静止 */
.fc-app .yt-card::before{
  background:radial-gradient(circle,rgba(255,0,0,0.18) 0%,transparent 70%);
}

/* 作品カード：時間差フェード（一度だけ）＋ホバーで浮き上がる */
.fc-app .portfolio-grid .work{transition:transform .8s cubic-bezier(.5,0,.1,1),box-shadow .8s,filter .8s}
.fc-app .portfolio-grid .work:hover{
  transform:translateY(-8px);
  box-shadow:0 30px 80px rgba(194,160,109,0.25);
  filter:brightness(1.06);
  z-index:2;
}
.fc-app .portfolio-grid .work.reveal{transition-delay:0s}
.fc-app .portfolio-grid .work.reveal:nth-child(2){transition-delay:.08s}
.fc-app .portfolio-grid .work.reveal:nth-child(3){transition-delay:.16s}
.fc-app .portfolio-grid .work.reveal:nth-child(4){transition-delay:.24s}
.fc-app .portfolio-grid .work.reveal:nth-child(5){transition-delay:.32s}
.fc-app .portfolio-grid .work.reveal:nth-child(6){transition-delay:.40s}
.fc-app .portfolio-grid .work.reveal:nth-child(7){transition-delay:.48s}

/* サービスカード：ホバーで内側グロウ */
.fc-app .case{transition:background-color .6s,box-shadow .6s}
.fc-app .case:hover{
  background:rgba(194,160,109,0.07);
  box-shadow:inset 0 0 80px rgba(194,160,109,0.10);
}

/* 価格：ホバー時のみシマー */
.fc-app .plan-price{transition:text-shadow .6s}
.fc-app .plan-row:hover .plan-price{text-shadow:0 0 40px rgba(194,160,109,0.4)}

/* 一貫担当：ホバーで金線が際立つ */
.fc-app .all-in-one{transition:border-color .6s,background .6s,box-shadow .6s}
.fc-app .all-in-one:hover{
  border-color:var(--gold);
  background:rgba(194,160,109,0.10);
  box-shadow:0 0 0 1px rgba(194,160,109,0.3);
}

/* セクション間の金線セパレータ（静止） */
.fc-app section + section::before,
.fc-app section + .youtube-strip::before,
.fc-app .youtube-strip + section::before,
.fc-app .awards + section::before{
  content:'';display:block;width:60px;height:1px;
  background:linear-gradient(90deg,transparent,var(--gold-soft) 50%,transparent);
  margin:0 auto -1px;position:relative;top:-1px;opacity:0.4;
}

/* セレクション色 */
.fc-app *::selection{background:var(--gold);color:var(--ink)}
.fc-app{
  -webkit-font-smoothing:antialiased;
  -moz-osx-font-smoothing:grayscale;
  text-rendering:optimizeLegibility;
}

/* スクロールヒント非表示 */
.fc-app .scroll-hint{display:none}

/* スマホでのみ表示する改行 */
.fc-app .sp-only{display:none}
@media (max-width:768px){
  .fc-app .sp-only{display:inline}
}

/* ===========================================================
   セクション左端切れ対策：Wix側のCSS干渉を完全に上書きする
   全セクションの左右paddingを!importantで強制し、box-sizingを保証
   =========================================================== */
.fc-app section,
.fc-app .awards,
.fc-app .themes,
.fc-app .youtube-strip{
  padding-left:48px !important;
  padding-right:48px !important;
  margin-left:0 !important;
  margin-right:0 !important;
  max-width:100% !important;
  box-sizing:border-box !important;
}
.fc-app .hero{padding-left:40px !important;padding-right:40px !important;padding-top:120px !important;padding-bottom:90px !important;background:#000 !important}
.fc-app #service{padding-top:160px !important;padding-bottom:140px !important}
.fc-app .portfolio{padding-top:80px !important;padding-bottom:140px !important}
.fc-app .message{padding-top:100px !important;padding-bottom:140px !important}
.fc-app .tagline{padding-top:120px !important;padding-bottom:40px !important}

/* 上部余白＆右ずれ対策：custom element ホストとmainを完全リセット */
from-creativity-page-v4{display:block !important;margin:0 !important;padding:0 !important;width:100% !important;max-width:100% !important;box-sizing:border-box !important;position:relative !important;left:0 !important;height:auto !important}
.fc-app{margin:0 !important;padding:0 !important;width:100% !important;max-width:100% !important;box-sizing:border-box !important;left:0 !important;right:auto !important}
/* nav が widget 端で見切れないよう、メニューの折り返しを許容 */
.fc-app nav.top{flex-wrap:wrap;gap:12px}
.fc-app #service .section-num,
.fc-app #service .section-h,
.fc-app #service .services-intro,
.fc-app section .section-num,
.fc-app section .section-h{
  margin-left:0 !important;
  padding-left:0 !important;
}
@media (max-width:768px){
  .fc-app section,
  .fc-app .awards,
  .fc-app .youtube-strip,
  .fc-app .hero,
  .fc-app .portfolio,
  .fc-app .tagline{
    padding-left:24px !important;
    padding-right:24px !important;
  }
  .fc-app .hero{padding-left:0 !important;padding-right:0 !important;padding-top:104px !important;padding-bottom:60px !important}
  .fc-app #service{padding-top:120px !important;padding-bottom:80px !important}
  .fc-app .portfolio{padding-top:60px !important;padding-bottom:80px !important}
  .fc-app .tagline{padding-top:80px !important;padding-bottom:96px !important}
}
@media (max-width:480px){
  .fc-app section,
  .fc-app .awards,
  .fc-app .youtube-strip,
  .fc-app .portfolio,
  .fc-app .tagline{
    padding-left:18px !important;
    padding-right:18px !important;
  }
  .fc-app .hero{padding-left:0 !important;padding-right:0 !important;padding-top:90px !important;padding-bottom:50px !important}
}

@media (prefers-reduced-motion: reduce){
  .fc-app .hero h1 .char,
  .fc-app .hero-video,
  .fc-app .reveal{animation:none;transition:none;opacity:1;transform:none}
}


@media(prefers-reduced-motion:reduce){
  .fc-app .reveal,.fc-app .hero h1 .char,.fc-app .hero .lead,.fc-app .hero-video{animation:none!important;transition:none!important;opacity:1!important;transform:none!important}
}

/* 2026-10-01: 目的別の入口と事業向け料金。既存セクションと動作を保持。 */
.fc-app .audience-paths{padding:76px 48px 82px;border-top:1px solid var(--gold-soft);border-bottom:1px solid var(--gold-soft);background:#11100d}
.fc-app .audience-inner{max-width:1280px;margin:auto}
.fc-app .audience-heading{margin-bottom:36px}
.fc-app .audience-heading p{font-family:var(--serif-jp);font-size:14px;color:var(--gold);margin-bottom:10px}
.fc-app .audience-heading h2{font-family:var(--serif-jp);font-size:30px;font-weight:400;line-height:1.6}
.fc-app .audience-columns{display:grid;grid-template-columns:1fr 1fr;gap:48px}
.fc-app .audience-path{padding:0 0 0 24px;border-left:1px solid var(--gold-soft)}
.fc-app .audience-path h3{font-family:var(--serif-jp);font-size:23px;font-weight:400;line-height:1.65;margin-bottom:18px}
.fc-app .audience-path p{font-family:var(--serif-jp);font-size:15px;line-height:2;color:rgba(245,241,232,.82);margin-bottom:18px;max-width:540px}
.fc-app .audience-path .audience-life-copy{font-size:20px;line-height:1.9;color:var(--paper)}
.fc-app .audience-link,.fc-app .business-contact{display:inline-block;max-width:100%;padding:12px 0;border-bottom:1px solid var(--gold);color:var(--gold);font-family:var(--serif-jp);font-size:15px;line-height:1.8;min-height:44px}
.fc-app .audience-link span,.fc-app .business-contact span{margin-left:10px}
.fc-app .audience-link:focus-visible,.fc-app .business-contact:focus-visible,.fc-app .life-price-guidance a:focus-visible{outline:2px solid var(--gold);outline-offset:5px}
.fc-app #business-pricing,.fc-app #service-pricing,.fc-app #portrait-3min{scroll-margin-top:calc(var(--fc-navh,80px) + 24px)}
.fc-app #service .business-rates{grid-template-columns:1fr}
.fc-app #service .case-business{border-right:0;padding:60px}
.fc-app #service .case-business .plan-list{max-width:1000px}
.fc-app #service .case-business .plan-row{display:grid;grid-template-columns:minmax(220px,1fr) minmax(240px,1fr);gap:28px;align-items:baseline;padding:24px 0}
.fc-app #service .case-business .plan-spec{font-size:13px;line-height:1.8;color:rgba(245,241,232,.75);margin:0}
.fc-app #service .case-business .plan-name{font-size:16px}
.fc-app #service .case-business .price-note{margin-bottom:20px;max-width:820px}
.fc-app .life-price-guidance{font-family:var(--serif-jp);font-size:15px;line-height:2.1;margin:26px 0;color:var(--paper)}
.fc-app .life-price-guidance a{color:var(--gold);border-bottom:1px solid var(--gold-soft)}
@media(max-width:768px){
.fc-app .audience-paths{padding:46px 22px}
.fc-app .audience-heading h2{font-size:25px}
.fc-app .audience-columns{grid-template-columns:1fr;gap:38px}
.fc-app .audience-path{padding-left:18px}
.fc-app .audience-path h3{font-size:20px}
.fc-app .audience-path p{font-size:14px}
.fc-app .audience-path .audience-life-copy{font-size:18px}
.fc-app .audience-link{font-size:14px}
.fc-app #service .case-business{padding:38px 22px}
.fc-app #service .case-business h3{font-size:23px}
.fc-app #service .case-business .plan-row{display:block;padding:21px 0}
.fc-app #service .case-business .plan-spec{font-size:12px;margin-top:10px}
.fc-app #service .case-business .plan-price{font-size:25px}
.fc-app .life-price-guidance{font-size:14px}
}

/* 個人・家族向けサービスを上部メニューから案内。Englishの既存配置を維持。 */
from-creativity-page-v4 .fc-app nav.top #navMenu a.nav-family{
  color:var(--gold);background:rgba(194,160,109,.09);border-color:rgba(194,160,109,.65);
  font-family:var(--serif-jp);font-size:13px;letter-spacing:.06em;white-space:nowrap;
}
from-creativity-page-v4 .fc-app nav.top #navMenu a.nav-family:hover{
  background:rgba(194,160,109,.18);border-color:var(--gold);color:var(--paper);
}
from-creativity-page-v4 .fc-app nav.top #navMenu a.nav-family:focus-visible{
  outline:2px solid var(--gold);outline-offset:4px;
}
@media(min-width:769px){
  from-creativity-page-v4 .fc-app nav.top #navMenu{gap:8px!important}
  from-creativity-page-v4 .fc-app nav.top #navMenu a:not(.nav-page){padding-left:8px;padding-right:8px;letter-spacing:.16em}
  from-creativity-page-v4 .fc-app nav.top #navMenu a.nav-family{padding:10px 14px}
}
@media(max-width:768px){
  from-creativity-page-v4 .fc-app nav.top #navMenu{width:100%;margin:0;justify-self:stretch}
  from-creativity-page-v4 .fc-app nav.top #navMenu a.nav-family{font-size:15px;min-height:44px;padding:12px 14px}
}


/* 2026-11-24: five independent services; keep the existing black/gold typography. */
.fc-app #service .service-rates{display:block}
.fc-app #service .service-offer{padding:46px 48px;border-right:0;border-top:0}
.fc-app #service .service-offer:not(:last-child){border-bottom:1px solid var(--gold-soft)}
.fc-app #service .service-offer-grid{display:grid;grid-template-columns:minmax(260px,.85fr) minmax(0,1.15fr);gap:50px;padding-top:28px}
.fc-app #service .service-heading .case-no{font-size:54px;margin-bottom:20px}
.fc-app #service .service-heading h3{font-size:24px;margin-bottom:24px}
.fc-app #service .service-price{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.fc-app #service .service-tax{font-family:var(--serif-jp);font-size:13px;color:var(--paper)}
.fc-app #service .service-scope{font-size:13px;margin:18px 0 0;color:var(--gold)}
.fc-app #service .service-body p{margin-bottom:20px}
.fc-app #service .service-body .service-copy{font-size:20px;color:var(--gold);line-height:1.9}
.fc-app #service .service-body .price-note{font-size:12px;margin-bottom:0}
.fc-app #service .service-method{margin:0 0 20px;padding-left:1.2em;list-style:disc;font-family:var(--serif-jp);font-size:14px;line-height:2;color:rgba(245,241,232,.82)}
.fc-app #service .service-method li{margin-bottom:4px}
.fc-app #service .business-estimate{max-width:1000px;margin:34px auto 0;font-family:var(--serif-jp);font-size:15px;line-height:2.1;color:rgba(245,241,232,.82)}
.fc-app #service .business-estimate p{margin-bottom:14px}
/* Group the three business services, with shared estimate information. */
.fc-app #service .business-service-group{padding:30px 36px 32px}
.fc-app #service .business-group-label{display:flex;align-items:center;gap:20px;max-width:1260px;margin:0 auto 24px;font-family:var(--serif-jp);font-size:14px;line-height:1.6;color:var(--gold)}
.fc-app #service .business-group-label span{font-family:var(--display);font-size:11px;letter-spacing:.22em}
.fc-app #service .business-service-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));max-width:1260px;margin:0 auto}
.fc-app #service .business-service-grid .service-offer{padding:0 26px;border:0}
.fc-app #service .business-service-grid .service-offer:first-child{padding-left:0}
.fc-app #service .business-service-grid .service-offer:last-child{padding-right:0}
.fc-app #service .business-service-grid .service-offer:not(:last-child){border-right:1px solid var(--gold-soft);border-bottom:0}
.fc-app #service .business-service-grid .service-offer-grid{display:block;padding-top:0}
.fc-app #service .business-service-grid .service-heading .case-no{font-size:32px;margin-bottom:12px}
.fc-app #service .business-service-grid .service-heading h3{font-size:22px;line-height:1.6;min-height:70.4px;margin-bottom:16px}
.fc-app #service .business-service-grid .service-heading .plan-price{font-size:26px}
.fc-app #service .business-service-grid .service-tax{font-size:12px}
.fc-app #service .business-service-grid .service-body{margin-top:24px}
.fc-app #service .business-service-grid .service-body p{font-size:14px;line-height:2;margin-bottom:14px}
.fc-app #service .business-service-grid .service-body p:last-child{margin-bottom:0}
.fc-app #service .business-service-grid .service-body .service-copy{font-size:17px;line-height:1.8}
.fc-app #service .business-service-grid .case:hover{background:transparent}
.fc-app #service .business-service-grid .case:hover .case-no{transform:none}
.fc-app #service .business-service-group .business-estimate{max-width:1260px;margin:26px auto 0;padding-top:22px;border-top:1px solid var(--gold-soft);font-size:14px;line-height:2}
.fc-app #service .business-service-group .business-estimate p{margin-bottom:10px}
@media(max-width:1024px){
.fc-app #service .business-service-grid{grid-template-columns:1fr}
.fc-app #service .business-service-grid .service-offer{padding:24px 0}
.fc-app #service .business-service-grid .service-offer:first-child{padding-top:0}
.fc-app #service .business-service-grid .service-offer:last-child{padding-bottom:0}
.fc-app #service .business-service-grid .service-offer:not(:last-child){border-right:0;border-bottom:1px solid var(--gold-soft)}
.fc-app #service .business-service-grid .service-offer-grid{display:grid;grid-template-columns:minmax(250px,.85fr) minmax(0,1.15fr);gap:32px}
.fc-app #service .business-service-grid .service-heading h3{min-height:0}
.fc-app #service .business-service-grid .service-body{margin-top:0}
}
@media(max-width:768px){
.fc-app #service .service-offer{padding:34px 22px}
.fc-app #service .service-offer-grid{grid-template-columns:1fr;gap:28px}
.fc-app #service .service-heading h3{font-size:22px;margin-bottom:20px}
.fc-app #service .service-heading .case-no{font-size:42px;margin-bottom:16px}
.fc-app #service .service-heading .plan-price{font-size:26px}
.fc-app #service .service-body p{font-size:14px;line-height:2}
.fc-app #service .service-body .service-copy{font-size:18px}
.fc-app #service .service-method{font-size:13px;line-height:1.95}
.fc-app #service .business-estimate{font-size:14px}
.fc-app #service .business-service-group{padding:24px 22px 28px}
.fc-app #service .business-group-label{flex-wrap:wrap;gap:8px 16px;margin-bottom:24px;font-size:13px}
.fc-app #service .business-service-grid .service-offer-grid{grid-template-columns:1fr;gap:20px}
.fc-app #service .business-service-grid .service-heading .case-no{font-size:28px;margin-bottom:10px}
.fc-app #service .business-service-grid .service-heading h3{font-size:22px;margin-bottom:14px}
.fc-app #service .business-service-group .business-estimate{margin-top:24px;padding-top:20px}
}

</style>`;
  const HTML = `
<main class="fc-app">
<nav class="top">
  <a href="#" class="logo" aria-label="From Creativity">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 222 412" preserveAspectRatio="xMidYMid meet" fill="currentColor" color="#fff" aria-hidden="true">
  <g transform="translate(-107 -306)">
    <path fill-rule="evenodd" d="M108.5 306H328Q329 306 329 307V638Q329 639.5 327.7 638.9C276.9 625.39 241.56 583.8 223.5 533.6Q223.3 533 222.5 533H213.5Q212.7 533 212.5 533.6C194.44 583.8 159.09 625.39 108.3 638.9Q107.5 639.1 107.5 638V307Q107.5 306 108.5 306ZM137 334.5H167Q172.5 334.5 172.5 340V370Q172.5 375.5 167 375.5H137Q131.5 375.5 131.5 370V340Q131.5 334.5 137 334.5ZM137 404.5H167Q172.5 404.5 172.5 410V439Q172.5 444.5 167 444.5H137Q131.5 444.5 131.5 439V410Q131.5 404.5 137 404.5ZM137 474.5H167Q172.5 474.5 172.5 480V511Q172.5 516.5 167 516.5H137Q131.5 516.5 131.5 511V480Q131.5 474.5 137 474.5Z"/>
    <path d="M217.5 622.5C227.5 622.5 235.5 630.7 235.5 641V645.5C235.5 650 225.5 663.2 225.5 670.5V699.5C225.5 706 226.6 712 228.5 717.5H207C209.5 709.5 210 703.6 210 699.5L209.9 675C209.9 668.5 209.5 665.7 206.4 660C203.8 655 199.5 648.5 199.5 645.5V641C199.5 630.7 207.5 622.5 217.5 622.5Z"/>
  </g>
</svg>
    <span class="logo-wordmark"><span class="logo-text">From&nbsp;Creativity</span><span class="logo-owner">佐々木駿平</span></span>
  </a>
  <button class="nav-toggle" id="navToggle" aria-label="メニューを開く" aria-expanded="false">
    <span></span><span></span><span></span>
  </button>
  <ul id="navMenu">
    <li><a href="#top" data-scroll-top="1">Top</a></li>
    <li><a href="#service">Service</a></li>
    <li><a href="#themes">Themes</a></li>
    <li><a href="#works">Works</a></li>
    <li><a href="https://www.from-creativity.com/films" target="_top">Film Notes</a></li>
    <li><a href="#about">Profile</a></li>
    <li><a href="#message">Message</a></li>
    <li class="nav-div" aria-hidden="true"></li>
    <li><a href="https://www.from-creativity.com/life-documentary" target="_top" class="nav-page nav-family">個人・家族向け</a></li>
    <li><a href="https://www.from-creativity.com/contact" target="_top" class="nav-page nav-contact">Contact</a></li>
  </ul>
</nav>

<section class="hero">
  <div class="hero-video-placeholder"></div>

  <div class="hero-grid">
    <div class="hero-text">
      <h1>
        人は誰もが、<br>語るべき物語を<br>持っている。
        <em>― ひとりの人生の物語を、<br class="sp-only">未来へ残す〝記録映画〟に ―</em>
      </h1>
      <p class="lead">
        自分史・終活の映像から、企業・店舗 PR・採用動画まで。<br>
        <span class="accent">人物ドキュメンタリー</span>を、元NHKディレクターの佐々木駿平が、丁寧な取材と言葉を生かす編集で残します。
      </p>
    </div>

    <div class="hero-video" id="concept-movie">
      <!-- 事業紹介 PV／コンセプトムービー（自動再生・ミュート開始） -->
      <video id="fcVideo" autoplay muted loop playsinline preload="auto"
             poster="https://static.wixstatic.com/media/0a9631_0d6027021819447aac13a2a1c5cd674d~mv2.jpg">
        <source src="https://video.wixstatic.com/video/0a9631_6a91c44a9d014b54b640c5d394767720/1080p/mp4/file.mp4" type="video/mp4">
      </video>

      <!-- カスタムコントロール -->
      <div class="video-ctrl" id="fcVideoCtrl">
        <button type="button" class="vc-btn" data-vc="restart" aria-label="最初から見る" title="最初から見る">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V1L7 6l5 5V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z"/></svg>
        </button>
        <button type="button" class="vc-btn" data-vc="play" aria-label="一時停止" title="一時停止">
          <svg class="ic-main" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h4v16H7zM13 4h4v16h-4z"/></svg>
          <svg class="ic-alt" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>
        </button>
        <div class="vc-seek">
          <input type="range" class="vc-range" id="fcVideoSeek" min="0" max="1000" value="0" step="1" aria-label="再生位置">
        </div>
        <span class="vc-time" id="fcVideoTime">0:00 / 0:00</span>
        <button type="button" class="vc-btn is-alt" data-vc="sound" aria-label="音声をオンにする" title="音声をオンにする">
          <svg class="ic-main" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 2v2a8 8 0 0 1 0 16v2a10 10 0 0 0 0-20z"/></svg>
          <svg class="ic-alt" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm18.5-1.1L20.1 6.5 17.6 9l-2.5-2.5-1.4 1.4L16.2 10.4l-2.5 2.5 1.4 1.4 2.5-2.5 2.5 2.5 1.4-1.4-2.5-2.5z"/></svg>
        </button>
        <button type="button" class="vc-btn" data-vc="full" aria-label="全画面表示" title="全画面表示">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5v2H6v3H4zm11-5h5v5h-2V6h-3V4zM4 15h2v3h3v2H4v-5zm14 0h2v5h-5v-2h3v-3z"/></svg>
        </button>
      </div>

      <div class="hero-video-meta">
        <span>CONCEPT MOVIE</span>
      </div>
    </div>
  </div>

  <div class="scroll-hint">SCROLL</div>
</section>


<section class="audience-paths" id="audience" aria-label="ご依頼の目的から選ぶ">
  <div class="audience-inner">
    <div class="audience-heading"><p>人物の言葉と日常から、映像をつくる。</p><h2>ご依頼の目的から</h2></div>
    <div class="audience-columns">
      <div class="audience-path">
        <h3>企業・店舗・団体の方へ</h3>
        <p>創業者の原点、社員の働く姿、職人が受け継ぐ仕事。本人の言葉と日常から、会社や店、活動の姿を描く人物ドキュメンタリーです。採用や広報、周年・事業承継にも。</p>
        <a class="audience-link" href="#service-pricing">制作内容・料金を見る <span aria-hidden="true">→</span></a>
      </div>
      <div class="audience-path">
        <h3>ご本人・ご家族・ご親類の方へ</h3>
        <p class="audience-life-copy">親や祖父母が元気な今。<br>声と暮らし、家族との時間を残す。</p>
        <p>両親の結婚記念日や、人生の節目の贈りものにも。ご本人の意向を確かめて撮影します。</p>
        <a class="audience-link" href="https://www.from-creativity.com/life-documentary" target="_top">生き姿を残すドキュメンタリーについて <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </div>
</section>

<div class="awards">
  <div class="awards-label">SELECTED FILM FESTIVALS</div>
  <div class="awards-track">
    <div class="award-item">
      <img class="laurel-img" loading="lazy" decoding="async" alt='Best Documentary Short Film - New York Istanbul Short Film Festival 2026' src="https://static.wixstatic.com/media/0a9631_81bbcacc2e4d4ad9a25a4e2349e053c5~mv2.png/v1/fit/w_480,h_480/file.webp">
      <div class="award-text">
        <span class="award-name">Best Documentary<br>Short Film</span>
        <span class="award-meta">NEW YORK ISTANBUL · 2026</span>
        <span class="award-sub">A Man, A Hobby, A Whole life</span>
      </div>
    </div>
    <div class="award-item">
      <img class="laurel-img" loading="lazy" decoding="async" alt='Best Documentary Film - 7th Kolkata International Micro Film Festival KIMFF 2026' src="https://static.wixstatic.com/media/0a9631_71d7fb2690e4454da4e211e570966dd4~mv2.png/v1/fit/w_480,h_480/file.webp">
      <div class="award-text">
        <span class="award-name">Best Documentary<br>Film</span>
        <span class="award-meta">KOLKATA · KIMFF 2026</span>
        <span class="award-sub">A Man, A Hobby, A Whole life</span>
      </div>
    </div>
    <div class="award-item">
      <img class="laurel-img" loading="lazy" decoding="async" alt='Honorable Mention - Mannheim Arts and Film Festival 2026' src="https://static.wixstatic.com/media/0a9631_ea483b1d3e6344b39c3b742fd7a41d1f~mv2.png/v1/fit/w_480,h_480/file.webp">
      <div class="award-text">
        <span class="award-name">Honorable Mention</span>
        <span class="award-meta">MANNHEIM ARTS & FILM · 2026</span>
        <span class="award-sub">A Man, A Hobby, A Whole life</span>
      </div>
    </div>
    <div class="award-item">
      <img class="laurel-img" loading="lazy" decoding="async" alt='Honorable Mention - Post-Cinema Film Festival 2026' src="https://static.wixstatic.com/media/0a9631_80fdba64574b4d08987f1bab8c047b98~mv2.png/v1/fit/w_480,h_480/file.webp">
      <div class="award-text">
        <span class="award-name">Honorable Mention</span>
        <span class="award-meta">POST-CINEMA FILM FEST · 2026</span>
        <span class="award-sub">A Man, A Hobby, A Whole life</span>
      </div>
    </div>
    <div class="award-item">
      <img class="laurel-img" loading="lazy" decoding="async" alt='Finalist - Sweden Film Awards 2026' src="https://static.wixstatic.com/media/0a9631_ae94139adb4c4c4f8124d27071c50080~mv2.png/v1/fit/w_480,h_480/file.webp">
      <div class="award-text">
        <span class="award-name">Finalist</span>
        <span class="award-meta">SWEDEN FILM AWARDS · 2026</span>
        <span class="award-sub">A Man, A Hobby, A Whole life</span>
      </div>
    </div>
    <div class="award-item" aria-hidden="true">
      <img class="laurel-img" loading="lazy" decoding="async" alt="" src="https://static.wixstatic.com/media/0a9631_81bbcacc2e4d4ad9a25a4e2349e053c5~mv2.png/v1/fit/w_480,h_480/file.webp">
      <div class="award-text">
        <span class="award-name">Best Documentary<br>Short Film</span>
        <span class="award-meta">NEW YORK ISTANBUL · 2026</span>
        <span class="award-sub">A Man, A Hobby, A Whole life</span>
      </div>
    </div>
    <div class="award-item" aria-hidden="true">
      <img class="laurel-img" loading="lazy" decoding="async" alt="" src="https://static.wixstatic.com/media/0a9631_71d7fb2690e4454da4e211e570966dd4~mv2.png/v1/fit/w_480,h_480/file.webp">
      <div class="award-text">
        <span class="award-name">Best Documentary<br>Film</span>
        <span class="award-meta">KOLKATA · KIMFF 2026</span>
        <span class="award-sub">A Man, A Hobby, A Whole life</span>
      </div>
    </div>
    <div class="award-item" aria-hidden="true">
      <img class="laurel-img" loading="lazy" decoding="async" alt="" src="https://static.wixstatic.com/media/0a9631_ea483b1d3e6344b39c3b742fd7a41d1f~mv2.png/v1/fit/w_480,h_480/file.webp">
      <div class="award-text">
        <span class="award-name">Honorable Mention</span>
        <span class="award-meta">MANNHEIM ARTS & FILM · 2026</span>
        <span class="award-sub">A Man, A Hobby, A Whole life</span>
      </div>
    </div>
    <div class="award-item" aria-hidden="true">
      <img class="laurel-img" loading="lazy" decoding="async" alt="" src="https://static.wixstatic.com/media/0a9631_80fdba64574b4d08987f1bab8c047b98~mv2.png/v1/fit/w_480,h_480/file.webp">
      <div class="award-text">
        <span class="award-name">Honorable Mention</span>
        <span class="award-meta">POST-CINEMA FILM FEST · 2026</span>
        <span class="award-sub">A Man, A Hobby, A Whole life</span>
      </div>
    </div>
    <div class="award-item" aria-hidden="true">
      <img class="laurel-img" loading="lazy" decoding="async" alt="" src="https://static.wixstatic.com/media/0a9631_ae94139adb4c4c4f8124d27071c50080~mv2.png/v1/fit/w_480,h_480/file.webp">
      <div class="award-text">
        <span class="award-name">Finalist</span>
        <span class="award-meta">SWEDEN FILM AWARDS · 2026</span>
        <span class="award-sub">A Man, A Hobby, A Whole life</span>
      </div>
    </div>
  </div>
</div>

<!-- 新着情報 -->
<div class="news">
  <div class="news-inner">
    <div class="news-label">NEWS ／ 新着情報</div>
    <ul class="news-list">
      <li>
        <a href="#portrait-3min">
          <span class="news-date">2026.11</span>
          <span class="news-title"><span class="news-tag">SERVICE</span>新サービス「3分の肖像」を追加しました</span>
          <span class="news-arrow">→</span>
        </a>
      </li>
      <li>
        <a href="https://personal.canon.jp/event/photographyexhibition/gallery/graphgate2026" target="_blank" rel="noopener">
          <span class="news-date">2026.10</span>
          <span class="news-title"><span class="news-tag">EXHIBITION</span>品川のキヤノンSタワーでの展示会に参加します</span>
          <span class="news-arrow">→</span>
        </a>
      </li>
      <li>
        <a href="https://personal.canon.jp/event/photographyexhibition/gallery/graphgate2026" target="_blank" rel="noopener">
          <span class="news-date">2026.10</span>
          <span class="news-title"><span class="news-tag">AWARD</span>写真・映像作家の発掘オーディション「第4回 Canon GRAPHGATE」で佳作に入賞しました</span>
          <span class="news-arrow">→</span>
        </a>
      </li>
      <li>
        <a href="#service">
          <span class="news-date">2026.08</span>
          <span class="news-title"><span class="news-tag">SERVICE</span>新サービス「1日密着ドキュメンタリー」を追加しました</span>
          <span class="news-arrow">→</span>
        </a>
      </li>
      <li>
        <a href="#client-works">
          <span class="news-date">2026.08</span>
          <span class="news-title"><span class="news-tag">WORKS</span>法人・店舗向けドキュメンタリー制作実績を追加しました</span>
          <span class="news-arrow">→</span>
        </a>
      </li>
      <li>
        <a href="https://youtu.be/zwogoIGO5Vc" target="_blank" rel="noopener">
          <span class="news-date">2026.08</span>
          <span class="news-title"><span class="news-tag">NEW FILM</span>新作ドキュメンタリーを公開しました</span>
          <span class="news-arrow">→</span>
        </a>
      </li>
    </ul>
  </div>
</div>

<section id="service">
  <div class="reveal">
    <div class="section-num">01 ／ SERVICE</div>
    <h2 class="section-h">サービス<br><em>人生と仕事を、〝記録映画〟として残す</em></h2>
    <p class="services-intro">
      ドキュメンタリー制作 ／ PR 映像制作。<br>
      もっとも得意とするのは、ひとりの人物を深く追う<em>人物ドキュメンタリー（ヒューマンドキュメンタリー）</em>です。<br>
      個人にも、企業にも。「人」を中心にした映像を、ナレーションに頼らずお作りします。
    </p>

    <!-- 一貫担当アピール -->
    <div class="all-in-one">
      <div class="all-in-one-label">ALL&nbsp;IN&nbsp;ONE</div>
      <div class="all-in-one-flow">
        <span>企画</span>
        <span class="dot">·</span>
        <span>取材</span>
        <span class="dot">·</span>
        <span>撮影</span>
        <span class="dot">·</span>
        <span>編集</span>
      </div>
      <p class="all-in-one-text">
        映像制作は、<em>すべて佐々木駿平が一貫して担当</em>します。<br>
        分業ではなく、ひとりが最初から最後まで責任を持って向き合うからこそ、
        撮るべき瞬間と、削るべきカットがわかります。
      </p>
    </div>
  </div>
  <div class="case-grid business-rates service-rates" id="service-pricing">
    <article class="case case--feature service-offer reveal" id="portrait-3min">
      <div class="stamp">For Everyone</div>
      <div class="service-offer-grid">
        <div class="service-heading">
          <div class="case-no">01.</div>
          <h3>3分の肖像</h3>
          <div class="service-price"><span class="plan-price">¥249,800</span><span class="service-tax">（税込）</span></div>
          <p class="service-scope">個人・法人 共通</p>
        </div>
        <div class="service-body">
          <p class="service-copy">3時間で撮る、<br>3分間の人物映画。</p>
          <p>企業で働く人、店主、職人、経営者、個人の方へ。その人の言葉や表情、仕事や暮らしの場面から、その人ならではの物語を描くショートドキュメンタリーです。</p>
          <p>映像作家・ドキュメンタリー監督の佐々木駿平が、取材・撮影・編集を担当します。</p>
          <ul class="service-method">
            <li>撮影時間：3時間</li>
            <li>完成尺：3分前後</li>
            <li>交通費：別途実費精算</li>
          </ul>
          <a class="business-contact" href="https://www.from-creativity.com/contact" target="_top">制作したい映像について相談する <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </article>
    <article class="case case--feature service-offer reveal" id="one-day-documentary">
      <div class="stamp">For Everyone</div>
      <div class="service-offer-grid">
        <div class="service-heading">
          <div class="case-no">02.</div>
          <h3>1日密着ドキュメンタリー</h3>
          <div class="service-price"><span class="plan-price">¥499,800</span><span class="service-tax">（税込）</span></div>
          <p class="service-scope">個人・法人 共通</p>
        </div>
        <div class="service-body">
          <p class="service-copy">尺を決めない。<br>構成を決めすぎない。<br>まず、一日その人と過ごす。</p>
          <p>朝から晩まで一人の人物に同行し、仕事、移動、食事、会話、何気ない表情など、その日に起きる出来事を記録します。</p>
          <ul class="service-method">
            <li>撮影は1日</li>
            <li>事前取材は必要最小限</li>
            <li>細かな事前構成は作らない</li>
            <li>完成尺を事前に決めない</li>
            <li>撮影した素材を見てから、構成と完成尺を決める</li>
          </ul>
          <p>完成作品は5分程度になることも、30分程度になることもあります。その人・その日に合う一本に仕上げます。</p>
          <p>撮影を1日に限定し、事前取材・事前構成を最小限にすることで、この価格で制作します。一日の出来事から作品を見つける、独立した制作方法です。</p>
          <p class="price-note">※ 納期は撮影から1ヶ月以内。オプションは別途料金です。1日密着の交通費・宿泊費などの実費の扱いは、ご相談のうえ決定します。全サービス、振込手数料はお客様負担です。費用総額はご契約前にお見積もりでご提示します。</p>
        </div>
      </div>
    </article>
    <div class="business-service-group" id="business-pricing" role="group" aria-label="企業・店舗・団体向けの制作料金">
      <p class="business-group-label"><span lang="en">For Business</span>企業・店舗・団体向け</p>
      <div class="business-service-grid">
    <article class="case case-business service-offer reveal" id="business-person-documentary">
      <div class="service-offer-grid">
        <div class="service-heading">
          <div class="case-no">03.</div>
          <h3>人物ドキュメンタリー</h3>
          <div class="service-price"><span class="plan-price">¥699,800<small>〜</small></span><span class="service-tax">（税込）</span></div>
        </div>
        <div class="service-body">
          <p>社員、職人、店主、経営者、専門職など、一人の人物を主人公にするドキュメンタリー。</p>
          <p>事前取材と企画・構成を通して、仕事や言葉、周囲との関係から、その人の背景や考え方まで描きます。</p>
        </div>
      </div>
    </article>
    <article class="case case-business service-offer reveal" id="company-documentary">
      <div class="service-offer-grid">
        <div class="service-heading">
          <div class="case-no">04.</div>
          <h3>企業ドキュメンタリー</h3>
          <div class="service-price"><span class="plan-price">¥880,000<small>〜</small></span><span class="service-tax">（税込）</span></div>
        </div>
        <div class="service-body">
          <p class="service-copy">人を撮る。会社が見えてくる。</p>
          <p>経営者や社員など「人」を通して、会社そのものを描くドキュメンタリー。</p>
          <p>そこで働く人々の姿から、企業の価値観・文化・空気を伝えます。</p>
        </div>
      </div>
    </article>
    <article class="case case-business service-offer reveal" id="brand-documentary">
      <div class="service-offer-grid">
        <div class="service-heading">
          <div class="case-no">05.</div>
          <h3>ブランドフィルム・<br>周年ドキュメンタリー</h3>
          <div class="service-price"><span class="plan-price">¥1,190,000<small>〜</small></span><span class="service-tax">（税込）</span></div>
        </div>
        <div class="service-body">
          <p>創業者、周年、事業承継、会社の歴史など、企業が積み重ねてきた時間を一本の作品として残します。</p>
          <p>創業者や社員への複数取材、複数日撮影などにも対応します。人の仕事と言葉を通して、受け継がれてきた企業の価値観や歴史を描きます。</p>
        </div>
      </div>
    </article>
      </div>
  <div class="business-estimate">
    <p>法人3サービスの表示価格は、税込の開始料金の目安です。必要な交通費・宿泊費の実費は別途です。初回相談で撮影日数・取材人数・場所・事前取材・構成・スタッフ数・納品内容・公開や利用の方法を整理し、正式なお見積もりをご案内します。</p>
    <p>まずは、制作したい映像についてお気軽にご相談ください。</p>
    <a class="business-contact" href="https://www.from-creativity.com/contact" target="_top">制作したい映像について相談する <span aria-hidden="true">→</span></a>
  </div>
    </div>
  </div>
  <p class="life-price-guidance"><a href="https://www.from-creativity.com/life-documentary" target="_top">生き姿を残すドキュメンタリーはこちら <span aria-hidden="true">→</span></a><br>ご本人・ご家族向けの「生き姿を残すドキュメンタリー」は、専用ページでご案内しています。</p>
  <div class="price-foot">※ 表示価格はすべて税込みです。法人3サービスは、ご相談内容に基づいて制作範囲と料金をお見積もりします。</div>
</section>

<!-- こんなご相談に -->
<section class="themes" id="themes">
  <div class="themes-head reveal">
    <div class="section-num">02 ／ WHAT WE FILM</div>
    <h2 class="section-h">こんなご相談に<em>お応えしています</em></h2>
    <p class="themes-lead">
      「説明するだけの動画」ではなく、<em>そこにいる人の思いや背景まで伝わる映像</em>にしたい。<br>
      東京都羽村市（西多摩）を拠点に、青梅・福生・昭島・立川など多摩地域をはじめ、東京全域・全国へ取材に伺います。
    </p>
  </div>

  <div class="themes-grid">
    <div class="theme-card reveal">
      <div class="theme-cat">終活・自分史</div>
      <p class="theme-desc">形式的な聞き取りではなく、<em>生い立ちから仕事、家族への思いまで</em>時間をかけて聴き取り、一本の記録映画として未来へ残します。</p>
    </div>
    <div class="theme-card reveal">
      <div class="theme-cat">家業・親の仕事の記録</div>
      <p class="theme-desc">長年続けてきた仕事を、元気なうちに映像で。<em>仕事風景・本人の話・家族との関係</em>まで含めて、ひとつの作品として残します。</p>
    </div>
    <div class="theme-card reveal">
      <div class="theme-cat">子どもの誕生・家族の節目</div>
      <p class="theme-desc">イベントの撮って出しではなく、<em>その日の空気と、交わされた言葉まで</em>。誕生・七五三・入園入学・結婚など、何度でも立ち返れる一本に。</p>
    </div>
    <div class="theme-card reveal">
      <div class="theme-cat">経営者・会社紹介</div>
      <p class="theme-desc">サービスの説明だけでなく、<em>代表がどんな思いで会社を始めたのか</em>、社員が普段どう働いているのかまで伝わる会社紹介映像に。</p>
    </div>
    <div class="theme-card reveal">
      <div class="theme-cat">採用・リクルート動画</div>
      <p class="theme-desc">社員インタビューを並べるだけでなく、<em>ひとりの社員の仕事に密着</em>し、職場の雰囲気と人柄が自然に伝わる採用動画に。</p>
    </div>
    <div class="theme-card reveal">
      <div class="theme-cat">店舗・飲食店</div>
      <p class="theme-desc">料理や店内をきれいに撮るだけでなく、<em>店主の人柄と、なぜこの店を始めたのか</em>まで描く店舗 PR 映像に。</p>
    </div>
    <div class="theme-card reveal">
      <div class="theme-cat">職人・工房・ものづくり</div>
      <p class="theme-desc">インタビューだけでなく、<em>実際の作業風景をじっくり撮影</em>し、技術と仕事への考え方が伝わる職人ドキュメンタリーに。</p>
    </div>
    <div class="theme-card reveal">
      <div class="theme-cat">保育園・幼稚園・学校</div>
      <p class="theme-desc">設備や教育方針を説明する PR 動画ではなく、<em>子どもたちと先生の普段の様子</em>から、その場所らしさが自然に伝わる映像に。</p>
    </div>
    <div class="theme-card reveal">
      <div class="theme-cat">福祉・NPO・社会活動</div>
      <p class="theme-desc">代表者が説明するだけでなく、<em>活動している人・利用している人の日常</em>を通して、活動の意味を伝えます。</p>
    </div>
    <div class="theme-card reveal">
      <div class="theme-cat">地域・まちづくり</div>
      <p class="theme-desc">観光地を並べる PR 動画ではなく、<em>そこで暮らす人・商売をしている人</em>を通して、その土地らしさが伝わる映像に。</p>
    </div>
    <div class="theme-card reveal">
      <div class="theme-cat">商品開発・プロジェクト</div>
      <p class="theme-desc">完成した商品の紹介ではなく、<em>完成までの過程と、開発した人たちの思い</em>を、数日間の取材でストーリーにまとめます。</p>
    </div>
    <div class="theme-card reveal">
      <div class="theme-cat">医院・クリニック・専門職</div>
      <p class="theme-desc">院内設備を紹介する広告ではなく、<em>なぜこの仕事をしているのか、患者さんにどう向き合っているのか</em>が伝わる映像に。</p>
    </div>
  </div>

  <div class="themes-foot reveal">
    共通しているのは、<strong>「人を主語にする」</strong>ということです。<br>
    企画・取材・撮影・編集をすべて佐々木駿平が一貫して担当し、必要に応じて数日間の密着取材を行います。ナレーションに頼らず、ご本人の言葉と表情で語らせる構成を得意としています。
  </div>
</section>

<section class="youtube-strip" id="youtube">
  <a href="https://www.youtube.com/@FromCreativity-Documentaries" target="_blank" rel="noopener" class="yt-card reveal">
    <div class="yt-left">
      <div class="yt-label">
        <svg viewBox="0 0 28 20" width="28" height="20" aria-hidden="true">
          <path fill="#FF0000" d="M27.4,3.1c-0.3-1.2-1.3-2.2-2.5-2.5C22.7,0,14,0,14,0S5.3,0,3.1,0.6 C1.9,0.9,0.9,1.9,0.6,3.1C0,5.3,0,10,0,10s0,4.7,0.6,6.9c0.3,1.2,1.3,2.2,2.5,2.5C5.3,20,14,20,14,20s8.7,0,10.9-0.6 c1.2-0.3,2.2-1.3,2.5-2.5C28,14.7,28,10,28,10S28,5.3,27.4,3.1z"/>
          <polygon fill="#FFFFFF" points="11.2,14.3 18.5,10 11.2,5.7"/>
        </svg>
        <span>OFFICIAL · YOUTUBE CHANNEL</span>
      </div>
      <h3 class="yt-title">From&nbsp;Creativity<br><em>Human&nbsp;Documentary.</em></h3>
      <p class="yt-desc">
        公式 YouTube チャンネル「From&nbsp;Creativity｜ヒューマンドキュメンタリー」。<br>
        ひとりの人生の物語を〝記録映画〟として残す、ドキュメンタリー作品を配信中。
      </p>
      <div class="yt-cta">
        <span class="yt-btn">SUBSCRIBE&nbsp;&nbsp;&nbsp;→</span>
        <span class="yt-handle">@FromCreativity-Documentaries</span>
      </div>
    </div>
    <div class="yt-right">
      <div class="yt-thumb yt-thumb-1"></div>
      <div class="yt-thumb yt-thumb-2"></div>
      <div class="yt-thumb yt-thumb-3"></div>
      <div class="yt-thumb yt-thumb-4"></div>
    </div>
  </a>
</section>

<!-- 法人・店舗向けドキュメンタリー制作実績 -->
<section class="client-works" id="client-works">
  <div class="client-head reveal">
    <div class="section-num">03 ／ CLIENT WORKS</div>
    <h2 class="section-h">法人・店舗向け<em>ドキュメンタリー制作実績</em></h2>
    <p class="client-lead">
      企業・店舗・団体さまからご依頼いただいた制作実績の一部です。<br>
      現場に通い、そこで働く「人」を中心に据えた記録映画としてお作りしています。
    </p>
  </div>
  <div class="client-grid">
    <article class="client-card reveal">
      <div class="client-no">01</div>
      <h3 class="client-client">社会福祉法人（東京）</h3>
      <div class="client-type">MID-LENGTH DOCUMENTARY<br><span class="jp">中編ドキュメンタリー</span></div>
      <p>モンテッソーリ教育に取り組む保育園を取材。園児たちの日々の活動を追い、その理念や取り組みを描く中編ドキュメンタリーを制作。</p>
    </article>
    <article class="client-card reveal">
      <div class="client-no">02</div>
      <h3 class="client-client">飲食店・カフェ（大阪）</h3>
      <div class="client-type">SHOP DOCUMENTARY<br><span class="jp">店舗ドキュメンタリー</span></div>
      <p>店舗オーナーへの人物取材を中心に、店が生まれた背景や仕事への思い、店舗の空気感を伝えるドキュメンタリーを制作。</p>
    </article>
    <article class="client-card reveal">
      <div class="client-no">03</div>
      <h3 class="client-client">自動車関連企業（東京）</h3>
      <div class="client-type">CRAFTSMANSHIP DOCUMENTARY<br><span class="jp">旧車修復ドキュメンタリー</span></div>
      <p>旧車の修復工程と、それに携わる職人を追ったドキュメンタリーを制作。職人の技術や仕事への姿勢を、修復の過程とともに記録。</p>
    </article>
  </div>
  <div class="client-foot">※ 公開許諾の関係上、法人名・店舗名は伏せて掲載しております。詳細は個別にお問い合わせください。</div>
</section>

<section class="portfolio" id="works">
  <div class="portfolio-head reveal">
    <div>
      <div class="section-num">04 ／ WORKS</div>
      <h2 class="section-h">作品&nbsp;<em>Portfolio.</em></h2>
    </div>
  </div>
  <div class="portfolio-grid">

    <!-- ▼ 作品01｜受賞作 / A Man, A Hobby, A Whole Life -->
    <a class="work work--poster span-3 reveal"
       href="https://youtu.be/FbfWuQoAqoY"
       target="_blank" rel="noopener"
       aria-label="離婚して車とバイクに9000万 - 趣味に全てを捧げる男の物語（YouTubeで再生）">
      <div class="work-cover yt-cover-01">01</div>
      <div class="work-yt-badge">
        <svg viewBox="0 0 28 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path fill="#fff" d="M27.4,3.1c-0.3-1.2-1.3-2.2-2.5-2.5C22.7,0,14,0,14,0S5.3,0,3.1,0.6 C1.9,0.9,0.9,1.9,0.6,3.1C0,5.3,0,10,0,10s0,4.7,0.6,6.9c0.3,1.2,1.3,2.2,2.5,2.5C5.3,20,14,20,14,20s8.7,0,10.9-0.6 c1.2-0.3,2.2-1.3,2.5-2.5C28,14.7,28,10,28,10S28,5.3,27.4,3.1z"/>
          <polygon fill="#FF0000" points="11.2,14.3 18.5,10 11.2,5.7"/>
        </svg>
        WATCH ON YT
      </div>
      <div class="work-info">
        <div class="work-cat">PERSONAL · 短編ドキュメンタリー（受賞作）</div>
        <h3 class="work-title">離婚して車とバイクに 9000 万円。<br>趣味に全てを捧げる男の物語。</h3>
        <div class="work-year">2025 · 10 MIN｜A Man, A Hobby, A Whole Life</div>
      </div>
    </a>

    <!-- ▼ 作品02｜澄江の空 Smie's Sky（東京・青梅） -->
    <a class="work work--poster span-3 reveal"
       href="https://youtu.be/xtZviIie2w0"
       target="_blank" rel="noopener"
       aria-label="澄江の空 - 86歳の傘屋、雨が降らない街で（YouTubeで再生）">
      <div class="work-cover yt-cover-02">02</div>
      <div class="work-yt-badge">
        <svg viewBox="0 0 28 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="#fff" d="M27.4,3.1c-0.3-1.2-1.3-2.2-2.5-2.5C22.7,0,14,0,14,0S5.3,0,3.1,0.6 C1.9,0.9,0.9,1.9,0.6,3.1C0,5.3,0,10,0,10s0,4.7,0.6,6.9c0.3,1.2,1.3,2.2,2.5,2.5C5.3,20,14,20,14,20s8.7,0,10.9-0.6 c1.2-0.3,2.2-1.3,2.5-2.5C28,14.7,28,10,28,10S28,5.3,27.4,3.1z"/><polygon fill="#FF0000" points="11.2,14.3 18.5,10 11.2,5.7"/></svg>
        WATCH ON YT
      </div>
      <div class="work-info">
        <div class="work-cat">PERSONAL · 短編ドキュメンタリー</div>
        <h3 class="work-title">澄江の空｜86 歳の傘屋、<br>雨が降らない街で。</h3>
        <div class="work-year">2026 · 11 MIN｜東京・青梅｜Smie's Sky</div>
      </div>
    </a>

    <!-- ▼ 作品03｜奥多摩・旧車ミーティング -->
    <a class="work work--video span-2 reveal"
       href="https://youtu.be/lAKV68K_rvk"
       target="_blank" rel="noopener"
       aria-label="奥多摩・旧車ミーティング 密着（YouTubeで再生）">
      <div class="work-cover yt-cover-03">03</div>
      <div class="work-yt-badge">
        <svg viewBox="0 0 28 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="#fff" d="M27.4,3.1c-0.3-1.2-1.3-2.2-2.5-2.5C22.7,0,14,0,14,0S5.3,0,3.1,0.6 C1.9,0.9,0.9,1.9,0.6,3.1C0,5.3,0,10,0,10s0,4.7,0.6,6.9c0.3,1.2,1.3,2.2,2.5,2.5C5.3,20,14,20,14,20s8.7,0,10.9-0.6 c1.2-0.3,2.2-1.3,2.5-2.5C28,14.7,28,10,28,10S28,5.3,27.4,3.1z"/><polygon fill="#FF0000" points="11.2,14.3 18.5,10 11.2,5.7"/></svg>
        WATCH ON YT
      </div>
      <div class="work-info">
        <div class="work-cat">EVENT · 1 日密着</div>
        <h3 class="work-title">奥多摩・旧車ミーティング</h3>
        <div class="work-year">2025 · 11 MIN</div>
      </div>
    </a>

    <!-- ▼ 作品04｜八王子の駄菓子屋おばちゃん -->
    <a class="work work--video span-2 reveal"
       href="https://youtu.be/p87q4C8VGEs"
       target="_blank" rel="noopener"
       aria-label="八王子の駄菓子屋おばちゃん（YouTubeで再生）">
      <div class="work-cover yt-cover-04">04</div>
      <div class="work-yt-badge">
        <svg viewBox="0 0 28 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="#fff" d="M27.4,3.1c-0.3-1.2-1.3-2.2-2.5-2.5C22.7,0,14,0,14,0S5.3,0,3.1,0.6 C1.9,0.9,0.9,1.9,0.6,3.1C0,5.3,0,10,0,10s0,4.7,0.6,6.9c0.3,1.2,1.3,2.2,2.5,2.5C5.3,20,14,20,14,20s8.7,0,10.9-0.6 c1.2-0.3,2.2-1.3,2.5-2.5C28,14.7,28,10,28,10S28,5.3,27.4,3.1z"/><polygon fill="#FF0000" points="11.2,14.3 18.5,10 11.2,5.7"/></svg>
        WATCH ON YT
      </div>
      <div class="work-info">
        <div class="work-cat">PERSONAL · 街と人</div>
        <h3 class="work-title">フワちゃんも愛した、<br>駄菓子屋おばちゃん。</h3>
        <div class="work-year">2025 · 13 MIN｜東京・八王子</div>
      </div>
    </a>

    <!-- ▼ 作品05｜CAFE TIPO 8（大阪） -->
    <a class="work work--video span-2 reveal"
       href="https://youtu.be/XEN8DWARd9Y"
       target="_blank" rel="noopener"
       aria-label="CAFE TIPO 8 - カフェ経営という、しんどくて楽しい生き方（YouTubeで再生）">
      <div class="work-cover yt-cover-05">05</div>
      <div class="work-yt-badge">
        <svg viewBox="0 0 28 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="#fff" d="M27.4,3.1c-0.3-1.2-1.3-2.2-2.5-2.5C22.7,0,14,0,14,0S5.3,0,3.1,0.6 C1.9,0.9,0.9,1.9,0.6,3.1C0,5.3,0,10,0,10s0,4.7,0.6,6.9c0.3,1.2,1.3,2.2,2.5,2.5C5.3,20,14,20,14,20s8.7,0,10.9-0.6 c1.2-0.3,2.2-1.3,2.5-2.5C28,14.7,28,10,28,10S28,5.3,27.4,3.1z"/><polygon fill="#FF0000" points="11.2,14.3 18.5,10 11.2,5.7"/></svg>
        WATCH ON YT
      </div>
      <div class="work-info">
        <div class="work-cat">BUSINESS · 経営者ドキュメンタリー</div>
        <h3 class="work-title">「カフェ経営」という、<br>しんどくて楽しい生き方。</h3>
        <div class="work-year">2025 · 13 MIN｜大阪・CAFE TIPO 8</div>
      </div>
    </a>

    <!-- ▼ 作品06｜増えちゃった（東京・奥多摩） -->
    <a class="work work--video span-3 reveal"
       href="https://youtu.be/zwogoIGO5Vc"
       target="_blank" rel="noopener"
       aria-label="増えちゃった - 短編ドキュメンタリー（YouTubeで再生）">
      <div class="work-cover yt-cover-06">06</div>
      <div class="work-yt-badge">
        <svg viewBox="0 0 28 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="#fff" d="M27.4,3.1c-0.3-1.2-1.3-2.2-2.5-2.5C22.7,0,14,0,14,0S5.3,0,3.1,0.6 C1.9,0.9,0.9,1.9,0.6,3.1C0,5.3,0,10,0,10s0,4.7,0.6,6.9c0.3,1.2,1.3,2.2,2.5,2.5C5.3,20,14,20,14,20s8.7,0,10.9-0.6 c1.2-0.3,2.2-1.3,2.5-2.5C28,14.7,28,10,28,10S28,5.3,27.4,3.1z"/><polygon fill="#FF0000" points="11.2,14.3 18.5,10 11.2,5.7"/></svg>
        WATCH ON YT
      </div>
      <div class="work-info">
        <div class="work-cat">PERSONAL · 短編ドキュメンタリー</div>
        <h3 class="work-title">増えちゃった</h3>
        <div class="work-year">2026 · 5 MIN｜東京・奥多摩</div>
      </div>
    </a>

    <!-- ▼ 作品07｜居酒屋・もがみ（東京・高田馬場） -->
    <a class="work work--video span-3 reveal"
       href="https://youtu.be/LWeY9iSR6qU"
       target="_blank" rel="noopener"
       aria-label="居酒屋・もがみ - 1日密着ドキュメンタリー（YouTubeで再生）">
      <div class="work-cover yt-cover-07">07</div>
      <div class="work-yt-badge">
        <svg viewBox="0 0 28 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="#fff" d="M27.4,3.1c-0.3-1.2-1.3-2.2-2.5-2.5C22.7,0,14,0,14,0S5.3,0,3.1,0.6 C1.9,0.9,0.9,1.9,0.6,3.1C0,5.3,0,10,0,10s0,4.7,0.6,6.9c0.3,1.2,1.3,2.2,2.5,2.5C5.3,20,14,20,14,20s8.7,0,10.9-0.6 c1.2-0.3,2.2-1.3,2.5-2.5C28,14.7,28,10,28,10S28,5.3,27.4,3.1z"/><polygon fill="#FF0000" points="11.2,14.3 18.5,10 11.2,5.7"/></svg>
        WATCH ON YT
      </div>
      <div class="work-info">
        <div class="work-cat">BUSINESS · 1 日密着ドキュメンタリー</div>
        <h3 class="work-title">居酒屋・もがみ</h3>
        <div class="work-year">2025 · 9 MIN｜東京・高田馬場</div>
      </div>
    </a>
  </div>
  <div class="portfolio-cta reveal">
    <a href="https://www.youtube.com/@FromCreativity-Documentaries" target="_blank" rel="noopener">VIEW ALL ON YOUTUBE</a>
  </div>
</section>

<section class="profile" id="about">
  <div class="profile-grid">
    <div class="profile-portrait reveal">
      <img src="https://static.wixstatic.com/media/0a9631_dc0b8ffe2cc6477a8663e46fb88d9f6f~mv2.jpg/v1/fit/w_1600,h_1600/file.webp" alt="From Creativity代表・佐々木駿平" loading="lazy">
      <div class="portrait-overlay"></div>
    </div>
    <div class="profile-content reveal">
      <div class="section-num">05 ／ PROFILE</div>
      <h2>ドキュメンタリーは、<br><em>聴くこと</em>から始まる。</h2>
      <div class="profile-name">Shumpei Sasaki</div>
      <div class="profile-role">映像作家｜From Creativity 代表</div>
      <dl class="profile-meta">
        <dt>NAME</dt><dd><span>佐々木　駿平</span> / Shumpei Sasaki</dd>
        <dt>BORN</dt><dd>1997 年・東京</dd>
        <dt>BASE</dt><dd>東京都羽村市（西多摩エリア）<br>首都圏（東京・神奈川・埼玉・千葉）を中心に全国対応<br><span style="font-size:11px;opacity:0.75">2025 年 10 月 1 日開業</span></dd>
        <dt>EMAIL</dt><dd><a href="mailto:sasaki@from-creativity.com">sasaki@from-creativity.com</a></dd>
      </dl>
      <div class="profile-bio">
        <p>1997 年、東京生まれ。早稲田大学卒業。野中章弘ゼミでジャーナリズムを学ぶ。大学在学時より、ドキュメンタリーの制作をはじめる。</p>
        <p>2019 年、初めてのドキュメンタリー『この“つながり”は切らせない 〜熊本地震・ある下宿の物語〜』を制作。取材、撮影、音楽など全てを 1 人で手がける。同年に制作した卒業制作『ピアノが私にくれたもの』は、2020 年、第 3 回ヤングリポーターコンペティションで毎日新聞社賞を受賞。東京ドキュメンタリー映画祭 2020 の正式上映作品にも選ばれる。</p>
        <p>2020 年、ディレクターとして NHK（日本放送協会）入局。初任地は熊本放送局。熊本では主にドキュメンタリー番組やスポーツ中継、情報番組などを担当。2022 年には「Dear にっぽん」で、学生時代に取材した下宿を再取材。同作『“学生さん”を待ち続けて』は全国放送され、現在もネットで配信されている。2024 年、初めて企画・原案・演出を手がけたラジオドラマ・FM シアター『風がやむまでは』を放送。以降、NHK ではドラマ制作に転じる。東京渋谷の放送センターに異動後、2025 年前期連続テレビ小説（朝ドラ）『あんぱん』に助監督・リサーチとして参加。</p>
        <p>2025 年 9 月 30 日をもって NHK を退職し、独立。映像作家としての活動をスタートする。</p>
      </div>
      <div class="profile-extra">
        <div class="profile-extra-h">PRIVATE</div>
        <p>プライベートでは 1 児の父。趣味は日本酒とラーメンを嗜むこと。</p>
        <p>脚本の執筆、楽曲制作も行なっている。「Departure」など 3 曲が、各種音楽配信サービスで配信中。</p>
      </div>

      <div class="profile-awards" id="awards-list">
        <div class="profile-awards-h">受賞歴など ／ AWARDS &amp; SELECTIONS</div>
        <ul>
          <li>第 3 回ヤングリポーターコンペティション　毎日新聞社賞<span>2020</span></li>
          <li>東京ドキュメンタリー映画祭2020　入選<span>2020</span></li>
          <li>NHK 九州沖縄ブロック新人選奨　第 1 位<span>2021</span></li>
          <li>7th Kolkata International Micro Film Festival（インド）　最優秀ドキュメンタリー映画賞<span>2026</span></li>
          <li>New York Istanbul Short Film Festival（アメリカ）　最優秀短編ドキュメンタリー映画賞<span>2026</span></li>
          <li>Mannheim Arts &amp; Film Festival（ドイツ）　特別賞（Honorable Mention）<span>2026</span></li>
          <li>Post-Cinema Film Festival（イタリア）　特別賞（Honorable Mention）<span>2026</span></li>
          <li class="profile-award-featured"><div class="profile-award-detail"><strong>第4回 GRAPHGATE 佳作</strong><small>（キヤノンマーケティングジャパン主催）</small></div><span>2026</span></li>
        </ul>
        <div class="awards-foot">
          ※「ピアノが私にくれたもの」（毎日新聞社賞／東京ドキュメンタリー映画祭2020 入選）<br>
          ※「クマロク！」リポート企画（NHK 九州沖縄ブロック新人選奨）<br>
          ※短編ドキュメンタリー映画「A Man, A Hobby, A Whole Life」（Kolkata / NY Istanbul / Mannheim / Post-Cinema）<br>
          ※GRAPHGATEは、写真・映像作家の発掘を目的としたオーディションです。
        </div>
      </div>
      <div class="nhk-works">
        <div class="nhk-works-h">NHK 時代の担当番組 ／ NHK&nbsp;WORKS</div>
        <div class="nhk-works-sub">2020 - 2025 ／ 一部抜粋</div>
        <ul class="nhk-list">
          <li>
            <span class="nhk-year">2025</span>
            <div>
              <span class="nhk-title">連続テレビ小説（朝ドラ）「あんぱん」<span class="nhk-tag">全国放送</span></span>
              <span class="nhk-meta">NHK 総合｜助監督・リサーチ</span>
            </div>
          </li>
          <li>
            <span class="nhk-year">2024</span>
            <div>
              <span class="nhk-title">FM シアター「風がやむまでは」<span class="nhk-tag">全国放送</span></span>
              <span class="nhk-meta">NHK-FM｜企画・原案・演出　※長編ラジオドラマ</span>
            </div>
          </li>
          <li>
            <span class="nhk-year">2024</span>
            <div>
              <span class="nhk-title">くまもとの風「令和 2 年 7 月豪雨 被災地からの声 ふたたび」</span>
              <span class="nhk-meta">NHK 熊本｜企画・ディレクター　※中編ドキュメンタリー</span>
            </div>
          </li>
          <li>
            <span class="nhk-year">2023</span>
            <div>
              <span class="nhk-title">くまもとの風「よみがえる阿蘇の魂 〜楼門復旧への 7 年〜」</span>
              <span class="nhk-meta">NHK 熊本｜ディレクター　※中編ドキュメンタリー</span>
            </div>
          </li>
          <li>
            <span class="nhk-year">2022</span>
            <div>
              <span class="nhk-title">Dear にっぽん「〝学生さん〟を待ち続けて」<span class="nhk-tag">全国放送</span></span>
              <span class="nhk-meta">NHK 総合｜企画・ディレクター　※中編ドキュメンタリー／アンコール放送に選出</span>
            </div>
          </li>
          <li>
            <span class="nhk-year">2022</span>
            <div>
              <span class="nhk-title">ロコだけが知っている<span class="nhk-tag">全国放送</span></span>
              <span class="nhk-meta">NHK 総合｜企画・ディレクター　※バラエティ番組</span>
            </div>
          </li>
          <li>
            <span class="nhk-year">2022</span>
            <div>
              <span class="nhk-title">あさイチ「みんなでシェア旅〝熊本〟天草・水俣のめぐみ」<span class="nhk-tag">全国放送</span></span>
              <span class="nhk-meta">NHK 総合｜企画・ディレクター　※情報番組</span>
            </div>
          </li>
          <li>
            <span class="nhk-year">2021</span>
            <div>
              <span class="nhk-title">クマロク！「天草 離島の春 〜若者の別れと帰郷〜」</span>
              <span class="nhk-meta">NHK 熊本｜企画・ディレクター・撮影・編集　※短編ドキュメンタリー</span>
            </div>
          </li>
          <li>
            <span class="nhk-year">2020</span>
            <div>
              <span class="nhk-title">クマロク！「令和 2 年 7 月豪雨 被災地からの声 〜人吉市〜」</span>
              <span class="nhk-meta">NHK 熊本｜撮影・ディレクター・編集　※短編ドキュメンタリー 計 3 本を放送</span>
            </div>
          </li>
          <li>
            <span class="nhk-year">2020</span>
            <div>
              <span class="nhk-title">J3 サッカー中継「ロアッソ熊本 VS 藤枝 MYFC」</span>
              <span class="nhk-meta">NHK 熊本｜ディレクター　※スポーツ中継</span>
            </div>
          </li>
        </ul>
        <div class="nhk-foot">※ ドキュメンタリー・情報番組・スポーツ中継・ラジオドラマ・連続テレビ小説と、ジャンルを横断して制作を担当。<br>中でも、ひとりの人物の人生に長く寄り添う<strong>人物ドキュメンタリー（ヒューマンドキュメンタリー）</strong>を最も得意としています。</div>
      </div>

      <div class="profile-onair">
        <div class="profile-onair-h">配信中の担当番組 ／ ON&nbsp;AIR</div>
        <div class="profile-onair-program">NHK ドキュメンタリー番組　Dear にっぽん『〝学生さん〟を待ち続けて』</div>
        <div class="profile-onair-credit">ディレクター：佐々木 駿平　／　語り：吉岡 里帆<br>NHK オンデマンド・Amazon Prime Video・U-NEXT にて配信中</div>
      </div>
    </div>
  </div>

  <div class="advisor reveal">
    <div class="advisor-portrait">
      <img src="https://static.wixstatic.com/media/0a9631_e2671b195f034902a788b4fd8f064576~mv2.jpg/v1/fit/w_840,h_840/file.webp" alt="エグゼクティブ・アドバイザー 野中章弘 - 早稲田大学名誉教授・アジアプレス代表" loading="lazy">
      <span class="portrait-frame-meta">AKIHIRO NONAKA</span>
    </div>
    <div class="advisor-content">
      <div class="advisor-label">EXECUTIVE ADVISOR ／ エグゼクティブ・アドバイザー</div>
      <div class="advisor-name">Akihiro Nonaka</div>
      <div class="advisor-name-jp">野中　章弘</div>
      <div class="advisor-title">
        早稲田大学名誉教授／アジアプレス・インターナショナル代表<br>
        ジャーナリスト・プロデューサー
      </div>
      <div class="advisor-tags">
        <span class="advisor-tag">JOURNALISM</span>
        <span class="advisor-tag">VIDEO JOURNALISM</span>
        <span class="advisor-tag">ASIA / 第三世界</span>
        <span class="advisor-tag">早稲田大学</span>
      </div>
      <div class="advisor-bio">
        <p class="lead">1953 年、兵庫県生まれ。日系アメリカ人、インドシナ紛争、アフガニスタン内戦、エチオピアの飢餓、台湾人元日本兵、カンボジア紛争、ビルマ（ミャンマー）の民主化、少数民族の武装闘争、タイのエイズ問題、チベット、東ティモール独立闘争、朝鮮半島問題、イラク戦争など、アジアを中心に第三世界の問題を取材し、新聞・雑誌・テレビなどで発表してきた。</p>
        <p>1987 年、報道規制の厳しいアジア諸国のジャーナリストたちのネットワークである「アジアプレス・インターナショナル」を設立。小型ビデオを使うビデオ・ジャーナリズム（VJ）の手法によるニュースリポートやドキュメンタリーを制作・プロデュース。NHK（ETV 特集、BS ドキュメンタリー など）を中心に、テレビ朝日、朝日ニュースター、MX テレビなど、発表本数は 200 本を超える。</p>
        <p>2004 年、第 3 回「放送人グランプリ特別賞」受賞。</p>
        <p>大学の教員としては、1990 年代より東京大学・立教大学・青山学院大学などで、ジャーナリズム論、映像論、時事問題研究などを担当。2000 年代からはおもに早稲田大学（全学副専攻、政治学研究科、教育学部 など）でジャーナリスト教育に注力している。</p>
      </div>
    </div>
  </div>
</section>

<section class="message" id="message">
  <div class="content reveal">
    <div class="label">06 ／ MESSAGE</div>
    <h2>〜なぜ人生や仕事を、<em>ドキュメンタリーとして残すのか</em>〜</h2>
    <div class="body">
      <p>私には、信じていることがあります。〝 人は誰もが、語るべき物語を持っている〟ということです。</p>
      <p>「語る価値のない人生」は、一つもありません。普段の暮らしや仕事を見て、お話を聞く。その中から、その人が何を大切にしてきたのかを探っていきます。</p>
      <p>私ができることは、映像をつくることだけです。やりたいことも、それだけなのです。命があるかぎり、人々の生き様と言葉を記録することが、私自身の使命だと思っています。</p>
      <p>お話を聴き、必要な質問を重ねます。インタビューだけでなく、仕事や暮らし、大切な人との会話も撮影し、ご本人の言葉と表情が伝わるように編集します。</p>
      <p>インタビューでは、沈黙も大事にします。決まった型はありません。テンプレートもありません。どんな作品にするのか、一緒にゼロから考えます。</p>
      <p>あなたの言葉や日常を、どんな作品にするか。相談しながら考えていきます。</p>
      <p>あなたや、あなたの大切な人のことを、まずは聞かせてください。</p>
    </div>
    <div class="sig">
      <div>
        <div style="font-size:11px;letter-spacing:0.3em;color:var(--gold);font-family:Georgia,'Times New Roman',serif;text-transform:none;margin-bottom:6px">From Creativity&nbsp;·&nbsp;<span style="font-family:var(--serif-jp);font-size:12px;letter-spacing:0.18em;font-weight:500">代表</span></div>
        <div class="sig-name">Shumpei Sasaki</div>
        <div style="font-family:var(--serif-jp);color:var(--ink);margin-top:4px">佐々木 駿平</div>
      </div>
    </div>
  </div>
</section>

<section class="tagline">
  <h2>
    Everything springs <span class="accent">from creativity</span>—<br>
    and at its heart, there's always a <em>story.</em>
  </h2>
  <p class="jp">全ては、「創造性」から生まれる。<br>そしてその奥には、必ず〝物語〟がある。</p>

</section>

<!-- CONTACT セクションとフッターはB案により削除（Wix側で配置） -->

<!-- スクロール追従の「まずは相談する」ボタン → /contact ページへ -->
<a href="https://www.from-creativity.com/contact" target="_top" class="float-cta">まずは相談する</a>
</main>



`;

  class FromCreativityPageV4 extends HTMLElement {
    defer(callback, delay) {
      if (!this._fcTimers) this._fcTimers = new Set();
      const timer = setTimeout(() => {
        this._fcTimers.delete(timer);
        if (this.isConnected) callback();
      }, delay);
      this._fcTimers.add(timer);
      return timer;
    }
    cancelDeferred(timer) {
      clearTimeout(timer);
      if (this._fcTimers) this._fcTimers.delete(timer);
    }
    connectedCallback() {
      this._fcTimers = new Set();
      this._fcDebugRequested = /[?&]fcdebug=1/.test(location.search) || /fcdebug/.test(location.hash);
      this.innerHTML = STYLES + HTML;
      this.dataset.fcVersion = VERSION;
      this.fixWixWrapper();
      this.splitHeroTitle();
      this.initInteractions();
      this.initVideoControls();
      this.ensureFloatCta();
      this.defer(() => { this.fixWixWrapper(); this.ensureFloatCta(); }, 300);
      this.defer(() => { this.fixWixWrapper(); this.ensureFloatCta(); }, 1500);
      this.defer(() => { this.fixWixWrapper(); this.ensureFloatCta(); }, 4000);
      this.hideCtaOnTagline();
      requestAnimationFrame(() => requestAnimationFrame(() => {
        this.dataset.fcReady = 'true';
        document.dispatchEvent(new CustomEvent('fc:ready'));
      }));

      /* 黒い余白トリム：描画後・読込後・回転時に実行 */
      [300, 800, 1500, 2500, 4000, 6000, 9000, 13000].forEach(t => this.defer(() => this.trimWixGap(), t));
      this._fcLoadTrim = () => this.defer(() => this.trimWixGap(), 400);
      window.addEventListener('load', this._fcLoadTrim);
      this.initDebugTrigger();
      this._fcResizeTrim = () => {
        this.cancelDeferred(this._fcResizeTimer);
        this._fcResizeTimer = this.defer(() => this.trimWixGap(), 400);
      };
      window.addEventListener('resize', this._fcResizeTrim, { passive: true });
      this.defer(() => this.querySelectorAll('.reveal:not(.in)').forEach(el => el.classList.add('in')), 5000);

    }
    /* コンセプトムービーのカスタムコントロール
       （自動再生はミュート必須。ユーザー操作で音声ON／一時停止／頭出し／シーク／全画面） */
    initVideoControls() {
      try {
        const root = this;
        const v = root.querySelector('#fcVideo');
        const bar = root.querySelector('#fcVideoCtrl');
        if (!v || !bar) return;

        const btnPlay  = bar.querySelector('[data-vc="play"]');
        const btnSound = bar.querySelector('[data-vc="sound"]');
        const btnFull  = bar.querySelector('[data-vc="full"]');
        const btnReset = bar.querySelector('[data-vc="restart"]');
        const seek     = root.querySelector('#fcVideoSeek');
        const timeEl   = root.querySelector('#fcVideoTime');

        const fmt = (s) => {
          if (!isFinite(s) || s < 0) s = 0;
          const m = Math.floor(s / 60), r = Math.floor(s % 60);
          return m + ':' + (r < 10 ? '0' : '') + r;
        };
        const paintSeek = () => {
          if (!seek) return;
          const p = seek.value / 10; // 0-1000 → 0-100%
          seek.style.setProperty('--p', p + '%');
        };

        let userPaused = false;
        let resumeWhenVisible = false;
        let policyPauses = 0;
        let nativeFullscreen = false;
        const initialRect = v.getBoundingClientRect();
        let inViewport = initialRect.bottom > 0 && initialRect.top < window.innerHeight &&
          initialRect.right > 0 && initialRect.left < window.innerWidth;
        const isVisible = () => {
          const fullscreen = document.fullscreenElement || document.webkitFullscreenElement;
          return !document.hidden && (inViewport || nativeFullscreen ||
            !!(fullscreen && (fullscreen === v || fullscreen.contains(v))));
        };
        // Autoplay may be blocked; user play still works without changing mute/seek state.
        const tryPlay = (userInitiated = true) => {
          if (userInitiated) userPaused = false;
          if (!isVisible()) { resumeWhenVisible = !userPaused; return; }
          resumeWhenVisible = false;
          const pr = v.play();
          if (pr && typeof pr.catch === 'function') {
            pr.catch(() => { if (btnPlay) btnPlay.classList.add('is-alt'); });
          }
        };
        const syncVideoVisibility = () => {
          if (!isVisible()) {
            if (!v.paused) {
              resumeWhenVisible = !userPaused;
              policyPauses++;
              v.pause();
            }
          } else if (v.paused && !userPaused && (resumeWhenVisible || (v.autoplay && !v.ended))) {
            tryPlay(false);
          }
        };
        let videoObserver = null;
        if ('IntersectionObserver' in window) {
          videoObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => { if (entry.target === v) inViewport = entry.isIntersecting; });
            syncVideoVisibility();
          }, { threshold: 0 });
          videoObserver.observe(v);
        }
        const beginNativeFullscreen = () => { nativeFullscreen = true; syncVideoVisibility(); };
        const endNativeFullscreen = () => { nativeFullscreen = false; syncVideoVisibility(); };
        document.addEventListener('visibilitychange', syncVideoVisibility);
        document.addEventListener('fullscreenchange', syncVideoVisibility);
        document.addEventListener('webkitfullscreenchange', syncVideoVisibility);
        v.addEventListener('webkitbeginfullscreen', beginNativeFullscreen);
        v.addEventListener('webkitendfullscreen', endNativeFullscreen);
        this._fcVideoCleanup = () => {
          if (videoObserver) videoObserver.disconnect();
          document.removeEventListener('visibilitychange', syncVideoVisibility);
          document.removeEventListener('fullscreenchange', syncVideoVisibility);
          document.removeEventListener('webkitfullscreenchange', syncVideoVisibility);
          v.removeEventListener('webkitbeginfullscreen', beginNativeFullscreen);
          v.removeEventListener('webkitendfullscreen', endNativeFullscreen);
          if (!v.paused) v.pause();
        };

        // 再生／一時停止
        if (btnPlay) {
          btnPlay.addEventListener('click', () => {
            if (v.paused) { tryPlay(); } else { userPaused = true; resumeWhenVisible = false; v.pause(); }
          });
        }
        v.addEventListener('play',  () => {
          userPaused = false;
          syncVideoVisibility();
          if (btnPlay) { btnPlay.classList.remove('is-alt'); btnPlay.setAttribute('aria-label','一時停止'); btnPlay.title = '一時停止'; }
        });
        v.addEventListener('pause', () => {
          if (policyPauses > 0) policyPauses--;
          else { userPaused = true; resumeWhenVisible = false; }
          if (btnPlay) { btnPlay.classList.add('is-alt'); btnPlay.setAttribute('aria-label','再生'); btnPlay.title = '再生'; }
        });

        // 最初から見る
        if (btnReset) {
          btnReset.addEventListener('click', () => { v.currentTime = 0; tryPlay(); });
        }

        // 音声のオン／オフ
        if (btnSound) {
          btnSound.addEventListener('click', () => {
            v.muted = !v.muted;
            if (!v.muted && v.volume === 0) v.volume = 1;
            btnSound.classList.toggle('is-alt', v.muted);
            btnSound.setAttribute('aria-label', v.muted ? '音声をオンにする' : '音声をオフにする');
            btnSound.title = v.muted ? '音声をオンにする' : '音声をオフにする';
          });
        }

        // 全画面表示
        if (btnFull) {
          btnFull.addEventListener('click', () => {
            const target = v.parentElement || v;
            if (document.fullscreenElement || document.webkitFullscreenElement) {
              (document.exitFullscreen || document.webkitExitFullscreen || function(){}).call(document);
            } else if (v.webkitEnterFullscreen) {
              v.webkitEnterFullscreen();          // iOS Safari
            } else if (target.requestFullscreen) {
              target.requestFullscreen();
            } else if (target.webkitRequestFullscreen) {
              target.webkitRequestFullscreen();
            }
          });
        }

        // シークバー
        let dragging = false;
        if (seek) {
          seek.addEventListener('input', () => {
            dragging = true;
            paintSeek();
            if (isFinite(v.duration) && v.duration > 0) {
              if (timeEl) timeEl.textContent = fmt(v.duration * (seek.value / 1000)) + ' / ' + fmt(v.duration);
            }
          });
          const commit = () => {
            if (isFinite(v.duration) && v.duration > 0) {
              v.currentTime = v.duration * (seek.value / 1000);
            }
            dragging = false;
          };
          seek.addEventListener('change', commit);
          seek.addEventListener('mouseup', commit);
          seek.addEventListener('touchend', commit);
        }
        v.addEventListener('timeupdate', () => {
          if (dragging || !isFinite(v.duration) || v.duration <= 0) return;
          if (seek) { seek.value = Math.round((v.currentTime / v.duration) * 1000); paintSeek(); }
          if (timeEl) timeEl.textContent = fmt(v.currentTime) + ' / ' + fmt(v.duration);
        });
        v.addEventListener('loadedmetadata', () => {
          if (timeEl) timeEl.textContent = fmt(0) + ' / ' + fmt(v.duration);
          paintSeek();
        });

        /* タッチ端末はホバーがないため、
           ・読み込み直後に数秒だけ表示して操作できることを知らせる
           ・その後は自動的に消える（動画に被り続けない）
           ・動画をタップすると再表示／もう一度タップで消える
           ・操作中はタイマーをリセットして消えないようにする */
        const coarse = window.matchMedia && window.matchMedia('(hover: none)').matches;
        if (coarse) {
          const HIDE_AFTER = 3500;
          let hideTimer = null;
          const showCtrl = () => {
            bar.classList.add('is-visible');
            this.cancelDeferred(hideTimer);
            hideTimer = this.defer(() => bar.classList.remove('is-visible'), HIDE_AFTER);
          };
          const hideCtrl = () => {
            this.cancelDeferred(hideTimer);
            bar.classList.remove('is-visible');
          };
          const box = v.parentElement || v;
          box.addEventListener('click', (ev) => {
            // コントロール自体の操作ならタイマーを延長するだけ
            if (ev.target && ev.target.closest && ev.target.closest('.video-ctrl')) {
              showCtrl();
              return;
            }
            if (bar.classList.contains('is-visible')) { hideCtrl(); } else { showCtrl(); }
          });
          // シーク操作中も消えないように
          if (seek) {
            seek.addEventListener('input', showCtrl);
            seek.addEventListener('touchstart', showCtrl, { passive: true });
          }
          showCtrl();   // 初回のみ数秒表示
        }

        if (v.autoplay && isVisible()) tryPlay(false);
        else syncVideoVisibility();
        paintSeek();
      } catch (e) { /* noop */ }
    }
    /* 最終セクション（タグライン）の下端を実測し、
       そこで要素を切り落とす。中身より下にある余白を物理的に無くす。
       フォント・画像の読み込み後に再計算するので、切れる心配はない。 */
    trimWixGap() {
      if (!this.isConnected || this._fcTrimming) return;
      this._fcTrimming = true;
      // Do not observe our own height corrections as new external changes.
      if (this._mo) this._mo.disconnect();
      try {
        if (/[?&]fcsafe=1/.test(location.search)) return;
        const setStyle = (element, name, value) => {
          if (element.style.getPropertyValue(name) !== value ||
              element.style.getPropertyPriority(name) !== 'important') {
            element.style.setProperty(name, value, 'important');
          }
        };
        const app = this.querySelector('.fc-app');
        if (!app) return;

        setStyle(app, 'height', 'auto');
        setStyle(app, 'min-height', '0px');
        setStyle(app, 'max-height', 'none');
        setStyle(app, 'align-self', 'start');
        setStyle(app, 'flex', '0 0 auto');

        const realH = Math.ceil(app.getBoundingClientRect().height);
        if (!realH || realH < 400) return;

        const clamp = (e2, h) => {
          setStyle(e2, 'min-height', '0px');
          setStyle(e2, 'height', h + 'px');
          setStyle(e2, 'max-height', h + 'px');
          setStyle(e2, 'overflow', 'hidden');
          setStyle(e2, 'align-self', 'start');
          setStyle(e2, 'flex', '0 0 auto');
        };
        setStyle(this, 'display', 'block');
        clamp(this, realH);

        const ancestors = [];
        let el = this.parentElement, n = 0;
        while (el && el !== document.body && el !== document.documentElement && n < 7) {
          ancestors.push(el); el = el.parentElement; n++;
        }

        /* 祖先を詰める。ただし「自分より下に中身が無い」場合だけ。
           下にWixのテキストなどがあるのに詰めると、それを切り落としてしまう。 */
        const hostBottom = this.getBoundingClientRect().bottom;
        ancestors.forEach(a2 => {
          const r = a2.getBoundingClientRect();
          if (r.bottom - hostBottom <= 8) return;
          let blocked = false;
          const kids = a2.querySelectorAll('*');
          for (let q = 0; q < kids.length && !blocked; q++) {
            const ch = kids[q];
            if (ch === this || this.contains(ch) || ch.contains(this)) continue;
            const cr = ch.getBoundingClientRect();
            if (cr.height > 8 && cr.bottom > hostBottom + 8) blocked = true;
          }
          if (blocked) return;
          clamp(a2, Math.ceil(hostBottom - r.top));
        });

        if (this._fcDebugRequested) {
          /* 診断：ホストより下にある「高さを持った要素」を特定する */
          const below = [];
          try {
            const all = document.body.querySelectorAll('*');
            for (let q = 0; q < all.length; q++) {
              const e3 = all[q];
              if (e3 === this || this.contains(e3) || e3.contains(this)) continue;
              const r3 = e3.getBoundingClientRect();
              if (r3.height > 60 && r3.top >= hostBottom - 4) {
                below.push({ tag: e3.tagName.toLowerCase(), id: e3.id || '-',
                             cls: (e3.className || '').toString().slice(0, 26) || '-',
                             h: Math.round(r3.height),
                             bg: getComputedStyle(e3).backgroundColor });
              }
            }
          } catch (e) { /* noop */ }
          below.sort((x, y) => y.h - x.h);
  
          this._diag = {
            realH: realH,
            hostH: Math.ceil(this.getBoundingClientRect().height),
            docH: document.documentElement.scrollHeight,
            below: below.slice(0, 6),
            chain: ancestors.map(c => {
              const cs = getComputedStyle(c);
              return { tag: c.tagName.toLowerCase(), id: c.id || '-',
                       cls: (c.className || '').toString().slice(0, 26) || '-',
                       h: Math.ceil(c.getBoundingClientRect().height),
                       minH: cs.minHeight, disp: cs.display, pos: cs.position,
                       bg: cs.backgroundColor };
            })
          };
  
        }

        /* 自動表示はオフ。診断は ?fcdebug=1 か、ロゴ5回タップで手動起動する。 */

        if (!this._mo && 'MutationObserver' in window) {
          this._mo = new MutationObserver(() => {
            if (!this.isConnected || this._fcTrimming) return;
            this.cancelDeferred(this._moT);
            this._moT = this.defer(() => this.trimWixGap(), 300);
          });
        }
        this._fcTrimAncestors = ancestors;
        if (!this._ro && 'ResizeObserver' in window) {
          this._ro = new ResizeObserver(() => {
            if (!this.isConnected) return;
            this.cancelDeferred(this._roT);
            this._roT = this.defer(() => this.trimWixGap(), 350);
          });
          this._ro.observe(app);
        }
      } catch (e) { this._err = String(e); }
      finally {
        this._fcTrimming = false;
        if (this.isConnected && this._mo) {
          const options = { attributes: true, attributeFilter: ['style'] };
          this._mo.observe(this, options);
          (this._fcTrimAncestors || []).forEach(c => this._mo.observe(c, options));
        }
      }
    }

    /* 診断モード（明示的に開いた場合だけ全体を走査）
        1) URL に ?fcdebug=1 または #fcdebug
        2) 左上のロゴを5回すばやくタップ              */
    initDebugTrigger() {
      try {
        if (this._fcDebugRequested) {
          [600, 1800, 3500, 6000, 10000].forEach(t => this.defer(() => { this.trimWixGap(); this.fcDebugPanel(); }, t));
        }
        const logo = this.querySelector('.logo');
        if (logo) {
          let c = 0, tm = null;
          logo.addEventListener('click', (e) => {
            c++; this.cancelDeferred(tm);
            tm = this.defer(() => { c = 0; }, 900);
            if (c >= 5) { c = 0; e.preventDefault(); this._fcDebugRequested = true; this.trimWixGap(); this.fcDebugPanel(); }
          });
        }
      } catch (e) { /* noop */ }
    }

    fcDebugPanel(auto) {
      try {
        const app = this.querySelector('.fc-app');
        if (!app) return;
        if (auto && this._autoShown) return;
        if (auto) this._autoShown = true;
        let box = document.getElementById('fcDebugBox');
        if (!box) {
          box = document.createElement('div');
          box.id = 'fcDebugBox';
          box.style.cssText = 'position:fixed;left:4px;right:4px;top:4px;z-index:2147483647;' +
            'background:#fff;color:#111;font:10px/1.45 ui-monospace,monospace;padding:8px 10px;' +
            'border:3px solid #E94B2B;border-radius:8px;max-height:80vh;overflow:auto;' +
            'box-shadow:0 8px 30px rgba(0,0,0,.6);white-space:pre-wrap';
          box.addEventListener('click', () => box.remove());
          document.body.appendChild(box);
        }
        const d = this._diag || {};
        const hostR = this.getBoundingClientRect(), appR = app.getBoundingClientRect();
        const hcs = getComputedStyle(this);
        let o = '■FC DIAG ' + VERSION + ' ※タップで閉じる\n';
        o += 'vw=' + window.innerWidth + ' main=' + Math.round(appR.height) +
             ' host=' + Math.round(hostR.height) + ' 差=' + Math.round(hostR.height - appR.height) + '\n';
        o += 'docH=' + document.documentElement.scrollHeight +
             ' 余=' + (document.documentElement.scrollHeight - Math.round(appR.height)) + '\n';
        o += '--- 祖先 ---\n';
        (d.chain || []).forEach((c, i) => {
          o += i + 1 + ':<' + c.tag + '>' + c.id + ' .' + c.cls + '\n   h=' + c.h +
               ' min=' + c.minH + ' ' + c.disp + '/' + c.pos + '\n   bg=' + c.bg + '\n';
        });
        o += '--- 下にある要素 ---\n';
        if (!(d.below || []).length) o += '(なし)\n';
        (d.below || []).forEach(c => {
          o += '<' + c.tag + '>' + c.id + ' .' + c.cls + '\n   h=' + c.h + ' bg=' + c.bg + '\n';
        });
        if (this._err) o += 'ERR ' + this._err;
        box.textContent = o;
      } catch (e) { /* noop */ }
    }

    /* 診断モード：URL に ?fcdebug=1 を付けると、
       高さの連鎖を画面上に表示する（スマホでも原因が見える） */

    /* Wix Editorで「ストレッチ」していても、本番では <section class="wixui-section"> に
       padding:48px が当たって content が48px右にずれ、結果として右側が切れる現象がある。
       祖先を遡って Wix セクションを見つけ padding/width を viewport全幅にリセットする。 */
    fixWixWrapper() {
      try {
        let el = this.parentElement;
        while (el && el !== document.body && el !== document.documentElement) {
          const isWixSection = el.tagName === 'SECTION' ||
            (el.classList && (el.classList.contains('wixui-section') || (el.id && /^comp-/.test(el.id))));
          if (isWixSection) {
            el.style.cssText += ';padding:0 !important;width:100vw !important;max-width:100vw !important;left:0 !important;right:0 !important;margin-left:0 !important;margin-right:0 !important;';
          }
          el = el.parentElement;
        }
      } catch (e) { /* noop */ }
    }
    /* タグライン（英語メッセージ）の直後（スクロールで通過後）に追従ボタンを隠す */
    syncCtaVisibility() {
      const tagline = this.querySelector('.tagline');
      const reached = tagline && tagline.getBoundingClientRect().top < window.innerHeight - 80;
      const hidden = document.body.classList.contains('fc-menu-open') || reached;
      const cta = document.body.querySelector('a[data-fc-cta="1"]') || this.querySelector('.float-cta');
      if (!cta) return;
      cta.style.setProperty('opacity', hidden ? '0' : '1', 'important');
      cta.style.setProperty('visibility', hidden ? 'hidden' : 'visible', 'important');
      cta.style.setProperty('pointer-events', hidden ? 'none' : 'auto', 'important');
      cta.style.transform = hidden ? 'translateY(20px)' : '';
    }
    hideCtaOnTagline() {
      this._fcCtaUpdate = () => this.syncCtaVisibility();
      window.addEventListener('scroll', this._fcCtaUpdate, { passive: true });
      window.addEventListener('resize', this._fcCtaUpdate, { passive: true });
      this.syncCtaVisibility();
    }
    /* 「まずは相談する」ボタンを確実に表示。
       1) HTML内の元ボタンは残す（最低限の表示を保証）
       2) document.body 直下にもクローンを置いて Wix のラッパー transform を回避し scroll 追従させる
       3) 失敗してもtry/catchで握り、元ボタンは生き続ける */
    ensureFloatCta() {
      if (!this.isConnected) return;
      try {
        const isMobile = window.innerWidth < 768;
        const styleStr = (
          'position:fixed !important;' +
          (isMobile
            ? 'bottom:18px;right:18px;left:auto;padding:10px 18px;border-radius:40px;font-size:13px;'
            : 'bottom:30px;right:30px;left:auto;padding:20px 32px;border-radius:50px;font-size:14px;') +
          'z-index:2147483646;background:#C2A06D;color:#0A0907;' +
          "font-family:'Shippori Mincho B1','Noto Serif JP',serif;" +
          'font-weight:500;letter-spacing:0.1em;' +
          'display:flex;align-items:center;gap:14px;text-decoration:none;' +
          'box-shadow:0 12px 40px rgba(194,160,109,0.45);' +
          'transition:transform .4s,box-shadow .4s;'
        );
        // body直下に既に存在すれば再作成しない（mobile/desktopの切替だけ更新）
        let bodyCta = document.body.querySelector('a[data-fc-cta="1"]');
        if (!bodyCta) {
          bodyCta = document.createElement('a');
          bodyCta.setAttribute('data-fc-cta', '1');
          bodyCta.classList.add('float-cta-detached');
          bodyCta.href = 'https://www.from-creativity.com/contact';
          bodyCta.target = '_top';
          bodyCta.setAttribute('aria-label', 'まずは相談する（お問い合わせページへ）');
          bodyCta.textContent = 'まずは相談する';
          bodyCta.addEventListener('mouseenter', () => {
            bodyCta.style.transform = 'translateY(-4px) scale(1.04)';
            bodyCta.style.boxShadow = '0 20px 50px rgba(194,160,109,0.55)';
          });
          bodyCta.addEventListener('mouseleave', () => {
            bodyCta.style.transform = '';
            bodyCta.style.boxShadow = '0 12px 40px rgba(194,160,109,0.45)';
          });
          document.body.appendChild(bodyCta);
        }
        bodyCta.style.cssText = styleStr;
        this.syncCtaVisibility();
        // 元のHTML側 .float-cta は重複防止のため非表示にする
        const local = this.querySelector('.float-cta');
        if (local) local.style.display = 'none';
      } catch (e) {
        // body直下挿入が失敗したら、element内の元ボタンを表示・position:fixed で動かす
        const local = this.querySelector('.float-cta');
        if (local) {
          local.style.display = '';
          local.style.cssText += ';position:fixed !important;bottom:30px;right:30px;z-index:99999;';
        }
      }
    }
    disconnectedCallback() {
      if (this._fcTimers) {
        this._fcTimers.forEach(timer => clearTimeout(timer));
        this._fcTimers.clear();
      }
      if (this._mo) this._mo.disconnect();
      if (this._ro) this._ro.disconnect();
      if (this._fcRevealObserver) this._fcRevealObserver.disconnect();
      this._fcRevealObserver = null;
      this._mo = this._ro = null;
      this._fcTrimAncestors = [];
      if (this._fcVideoCleanup) this._fcVideoCleanup();
      this._fcVideoCleanup = null;
      window.removeEventListener('load', this._fcLoadTrim);
      window.removeEventListener('resize', this._fcResizeTrim);
      window.removeEventListener('resize', this._fcNavResize);
      window.removeEventListener('scroll', this._fcCtaUpdate);
      window.removeEventListener('resize', this._fcCtaUpdate);
      document.body.classList.remove('fc-menu-open');
      const cta = document.body.querySelector('a[data-fc-cta="1"]');
      if (cta) cta.remove();
    }
    splitHeroTitle() {
      const h1 = this.querySelector('.hero h1');
      if (!h1) return;
      /* 行頭禁則文字：句読点・閉じ括弧などは行の先頭に置かない。
         1文字ずつ span 化するとブラウザの禁則処理が効かなくなるため、
         これらは直前の文字と同じ span にまとめて分割不可にする。 */
      const NO_LINE_START = '。、，．・：；！？）］｝」』〉》】〕”’ー々ゝゞヽヾ〟‐〜';
      const walk = (node) => {
        const out = [];
        node.childNodes.forEach(child => {
          if (child.nodeType === Node.TEXT_NODE) {
            const text = child.textContent;
            for (let i = 0; i < text.length; i++) {
              const c = text[i];
              if (!c.trim()) { out.push(document.createTextNode(c)); continue; }
              const last = out.length ? out[out.length - 1] : null;
              const lastIsChar = last && last.nodeType === Node.ELEMENT_NODE && last.className === 'char';
              if (NO_LINE_START.indexOf(c) !== -1 && lastIsChar) {
                last.textContent += c;   // 直前の文字にぶら下げる
                continue;
              }
              const span = document.createElement('span');
              span.className = 'char';
              span.textContent = c;
              span.style.animationDelay = (0.04 * out.length) + 's';
              out.push(span);
            }
          } else if (child.nodeType === Node.ELEMENT_NODE) {
            out.push(child.cloneNode(true));
          }
        });
        return out;
      };
      const newNodes = walk(h1);
      h1.innerHTML = '';
      newNodes.forEach(n => h1.appendChild(n));
    }
    initInteractions() {
      const root = this;
      const toggle = root.querySelector('#navToggle');
      const menu = root.querySelector('#navMenu');
      if (toggle && menu) {
        const syncNavHeight = () => {
          try {
            const nav = root.querySelector('nav.top');
            if (nav) {
              const h = Math.round(nav.getBoundingClientRect().height);
              if (h > 20) document.documentElement.style.setProperty('--fc-navh', h + 'px');
            }
          } catch (e) { /* noop */ }
        };
        syncNavHeight();
        this._fcNavResize = syncNavHeight;
        window.addEventListener('resize', this._fcNavResize, { passive: true });
        [300, 1200, 3000].forEach(t => this.defer(syncNavHeight, t));

        toggle.addEventListener('click', () => {
          syncNavHeight();
          const open = menu.classList.toggle('is-open');
          toggle.classList.toggle('is-open', open);
          document.body.classList.toggle('fc-menu-open', open);
          toggle.setAttribute('aria-expanded', String(open));
          toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
          root.syncCtaVisibility();
        });
      }
      // メニューリンクのスムーズスクロール
      const navLinks = root.querySelectorAll('nav.top ul a, .news-list a[href^="#"], .audience-link[href="#service-pricing"]');
      navLinks.forEach(a => {
        a.addEventListener('click', (ev) => {
          const href = a.getAttribute('href') || '';
          // 外部リンクや /contact 等はそのまま
          if (!href.startsWith('#')) {
            // モバイルメニュー閉じるだけ
            if (menu && toggle) {
              menu.classList.remove('is-open'); toggle.classList.remove('is-open');
              document.body.classList.remove('fc-menu-open');
              toggle.setAttribute('aria-expanded', 'false');
              toggle.setAttribute('aria-label', 'メニューを開く');
              root.syncCtaVisibility();
            }
            return;
          }
          ev.preventDefault();
          const isTop = a.dataset.scrollTop === '1' || href === '#' || href === '#top';
          let targetY = 0;
          const navEl = root.querySelector('nav.top');
          const navH = (navEl ? navEl.offsetHeight : 60) + 12;
          if (isTop) {
            targetY = 0;
          } else {
            const target = root.querySelector(href);
            if (target) {
              const rect = target.getBoundingClientRect();
              targetY = window.scrollY + rect.top - navH;
            }
          }
          // ヒーローを上書きしてしまうほど上にいかないよう0で下限
          targetY = Math.max(0, targetY);
          window.scrollTo({ top: targetY, behavior: 'smooth' });
          if (menu && toggle) {
              menu.classList.remove('is-open'); toggle.classList.remove('is-open');
              document.body.classList.remove('fc-menu-open');
              toggle.setAttribute('aria-expanded', 'false');
              toggle.setAttribute('aria-label', 'メニューを開く');
              root.syncCtaVisibility();
            }
        });
      });
      // ロゴクリックでもトップへ
      const logo = root.querySelector('nav.top .logo');
      if (logo) {
        logo.addEventListener('click', (ev) => {
          ev.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(entries => {
          entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
          });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
        this._fcRevealObserver = io;
        root.querySelectorAll('.reveal').forEach(el => io.observe(el));
      } else {
        root.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
      }
    }
  }
  customElements.define('from-creativity-page-v4', FromCreativityPageV4);
})();
