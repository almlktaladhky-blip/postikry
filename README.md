# postikry
HaBy Birthyear
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#210b16">
<title>حكايتنا | من ٦ ديسمبر ٢٠٢٢</title>
<style>
@import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cairo:wght@400;500;600;700;800&display=swap');
:root{--bg:#160811;--wine:#3b1024;--gold:#e8c58b;--cream:#f8eee5;--muted:#cbb6bd}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:radial-gradient(ellipse at 50% -10%,#65233e 0%,#2a0d1b 42%,#12060d 100%);color:var(--cream);font-family:'Cairo',sans-serif;min-height:100vh;overflow-x:hidden}
body:before{content:"";position:fixed;inset:0;pointer-events:none;opacity:.18;background-image:radial-gradient(#f2d4a4 1px,transparent 1px);background-size:43px 43px;mask-image:linear-gradient(to bottom,black,transparent 75%)}
nav{position:absolute;top:0;left:0;right:0;display:flex;justify-content:space-between;align-items:center;padding:22px 7%;z-index:2}
.brand{font-family:'Amiri',serif;color:var(--gold);font-size:25px;letter-spacing:1px}
.navtag{font-size:11px;color:#e5c7c9;border:1px solid #ffffff2b;border-radius:30px;padding:7px 15px}
.hero{min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:110px 22px 70px;position:relative}
.hero-inner{max-width:850px;position:relative;z-index:1}
.eyebrow{color:var(--gold);font-size:12px;letter-spacing:3px;margin-bottom:23px}
h1{font-family:'Amiri',serif;font-weight:400;font-size:clamp(55px,10vw,105px);line-height:1.12;margin:0;color:#fff4e9;text-shadow:0 5px 35px #d99b6a35}
h1 span{color:var(--gold);display:block}
.intro{max-width:570px;margin:25px auto 0;color:#ddcbd0;line-height:2.2;font-size:15px}
.date-pill{display:inline-flex;align-items:center;gap:10px;margin-top:30px;padding:11px 20px;border:1px solid #d7b47b70;border-radius:50px;color:#f2d7aa;background:#ffffff08;font-size:13px}
.spark{color:var(--gold);font-size:18px}
.scroll{margin-top:58px;color:#b99ca6;font-size:11px;letter-spacing:2px}
.scroll:after{content:"";display:block;width:1px;height:35px;background:linear-gradient(var(--gold),transparent);margin:12px auto 0}
section{padding:85px 20px;position:relative}
.section-wrap{max-width:1000px;margin:auto}
.section-label{text-align:center;color:var(--gold);font-size:11px;letter-spacing:3px;margin-bottom:13px}
.section-title{text-align:center;font-family:'Amiri',serif;font-size:clamp(34px,6vw,52px);font-weight:400;margin:0 0 15px}
.section-sub{text-align:center;color:var(--muted);font-size:13px;line-height:2;margin:0 auto 40px;max-width:560px}
.counter-card{max-width:850px;margin:auto;padding:35px 25px 38px;border:1px solid #d9b77d55;border-radius:28px;background:linear-gradient(135deg,#ffffff0b,#ffffff03);box-shadow:0 25px 90px #0005;backdrop-filter:blur(8px)}
.counter-head{text-align:center;color:#d9c3c5;font-size:13px;margin-bottom:28px}
.counter{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;direction:rtl}
.unit{padding:22px 8px 17px;border-radius:18px;background:linear-gradient(180deg,#5a1b35aa,#2b0e1caa);border:1px solid #d9b77d36;text-align:center}
.num{font-family:'Amiri',serif;font-size:clamp(34px,6vw,58px);color:var(--gold);line-height:1.1;font-variant-numeric:tabular-nums}
.unit small{display:block;color:#d9c2c6;font-size:11px;margin-top:9px}
.counter-note{text-align:center;color:#a98f98;font-size:11px;margin-top:23px}
.message{max-width:720px;margin:0 auto;text-align:center;padding:15px 20px}
.message p{font-family:'Amiri',serif;font-size:clamp(23px,4vw,32px);line-height:2.15;color:#f0dfe0;margin:0}
.message .goldline{width:65px;height:1px;background:var(--gold);margin:30px auto}
.message .signature{color:var(--gold);font-family:'Amiri',serif;font-size:25px}
.memories{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:42px}
.memory{min-height:190px;padding:25px 20px;border:1px solid #ffffff1a;border-radius:20px;background:linear-gradient(145deg,#ffffff0b,#ffffff03);display:flex;flex-direction:column;justify-content:space-between}
.memory .symbol{font-size:23px;color:var(--gold)}
.memory h3{font-family:'Amiri',serif;font-weight:400;font-size:25px;margin:12px 0 4px}
.memory p{font-size:12px;color:#cbb6bd;line-height:1.9;margin:0}
.final{padding-bottom:100px}
.final-box{max-width:800px;margin:auto;text-align:center;padding:50px 22px;border-radius:28px;background:linear-gradient(130deg,#4a142c,#240b19);border:1px solid #d9b77d66;position:relative;overflow:hidden}
.final-box:before,.final-box:after{content:"✦";position:absolute;color:#e8c58b55;font-size:65px}
.final-box:before{top:10px;right:22px}.final-box:after{bottom:2px;left:22px}
.final-box h2{font-family:'Amiri',serif;font-size:42px;font-weight:400;margin:0 0 15px}
.final-box p{color:#e2cdd2;line-height:2.1;font-size:14px;max-width:560px;margin:auto}
footer{text-align:center;padding:0 20px 30px;color:#9e818d;font-size:11px}
.heart{color:#d99b87}
@media(max-width:650px){nav{padding:18px 6%}.memories{grid-template-columns:1fr}.memory{min-height:145px}.counter{gap:7px}.unit{padding:17px 4px 14px}.counter-card{padding:28px 13px}.intro{font-size:14px}.hero{min-height:92vh}}
</style>
</head>
<body>
<nav><div class="brand">حكايتنا</div><div class="navtag">منذ ٦ ديسمبر ٢٠٢٢</div></nav>
<main>
<header class="hero">
 <div class="hero-inner">
  <div class="eyebrow">حكاية بدأت… وما زالت تُكتب</div>
  <h1>مش مجرد وقت،<span>دي حكاية عمر.</span></h1>
  <p class="intro">في حكايات بتبدأ بلحظة، وبعدها كل يوم بيضيف لها معنى جديد. ودي حكايتنا… بكل تفاصيلها، وضحكتها، وأيامها اللي لسه جاية.</p>
  <div class="date-pill"><span class="spark">✦</span> ٦ ديسمبر ٢٠٢٢ <span class="spark">✦</span></div>
  <div class="scroll">انزل واكتشف حكايتنا</div>
 </div>
</header>
<section id="time">
 <div class="section-wrap">
  <div class="section-label">كل ثانية ليها حكاية</div>
  <h2 class="section-title">والوقت بيشهد علينا</h2>
  <p class="section-sub">من أول يوم لحد اللحظة دي… عدّاد بيحسب حكاية لسه مستمرة.</p>
  <div class="counter-card">
   <div class="counter-head">عدّى على بداية حكايتنا</div>
   <div class="counter">
    <div class="unit"><div class="num" id="days">—</div><small>يوم</small></div>
    <div class="unit"><div class="num" id="hours">—</div><small>ساعة</small></div>
    <div class="unit"><div class="num" id="minutes">—</div><small>دقيقة</small></div>
    <div class="unit"><div class="num" id="seconds">—</div><small>ثانية</small></div>
   </div>
   <div class="counter-note">والأجمل إن الحكاية لسه مكملة…</div>
  </div>
 </div>
</section>
<section>
 <div class="section-wrap">
  <div class="section-label">كلام من القلب</div>
  <h2 class="section-title">إلى حكايتنا</h2>
  <div class="message">
   <p>مش محتاجين مناسبة كبيرة عشان نفتكر إن وجودنا في حياة بعض حاجة تستاهل الامتنان. كل سنة بتعدّي بتعلّمنا إن الحكايات الحلوة مش بتتقاس بعدد الأيام، لكن بكل المعاني اللي بنسيبها جوا بعض.</p>
   <div class="goldline"></div>
   <div class="signature">وما زال في الحكاية فصول أجمل…</div>
  </div>
 </div>
</section>
<section>
 <div class="section-wrap">
  <div class="section-label">فصول الحكاية</div>
  <h2 class="section-title">خمس سنين على الطريق</h2>
  <p class="section-sub">مش كل يوم كان شبه التاني، وده سر إن لكل سنة حكايتها الخاصة.</p>
  <div class="memories">
   <article class="memory"><div class="symbol">✧</div><div><h3>البداية</h3><p>٦ ديسمبر ٢٠٢٢ — أول سطر في حكاية مختلفة.</p></div></article>
   <article class="memory"><div class="symbol">✦</div><div><h3>التفاصيل</h3><p>أيام ومواقف صغيرة بقت ذكريات كبيرة.</p></div></article>
   <article class="memory"><div class="symbol">❋</div><div><h3>اللي جاي</h3><p>مساحة جديدة لأحلام وذكريات لسه مستنيانا.</p></div></article>
  </div>
 </div>
</section>
<section class="final">
 <div class="final-box">
  <h2>إلى ما لا نهاية…</h2>
  <p>هداية، في حاجات كتير ممكن تتغير مع الوقت، لكن أجمل ما في الحكاية إنها لسه بتتكتب. يا رب تفضل الأيام الجاية مليانة طمأنينة وفرح وذكريات تستاهل نفتكرها.</p>
 </div>
</section>
</main>
<footer>صُنعت بكل حب لحكاية بدأت في ٦ ديسمبر ٢٠٢٢ <span class="heart">♥</span></footer>
<script>
const start = new Date(2022, 11, 6, 0, 0, 0).getTime();
const ids = ['days','hours','minutes','seconds'];
function tick(){
 const diff=Math.max(0,Date.now()-start);
 const values=[Math.floor(diff/86400000),Math.floor(diff/3600000)%24,Math.floor(diff/60000)%60,Math.floor(diff/1000)%60];
 ids.forEach((id,i)=>document.getElementById(id).textContent=values[i].toLocaleString('ar-EG'));
}
tick();setInterval(tick,1000);
</script>
</body>
</html>
