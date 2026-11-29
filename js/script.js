/* =====================================================================
   ✏️  EDIT EVERYTHING HERE — this is the only part you need to change
   ===================================================================== */
const CONFIG = {
  partnerName: "My Love",                     // ← her/his name
  yourName: "Me",                             // ← your name (letter signature)

  // 🎵 SONG: paste a direct .mp3 link (or a file name like "song.mp3" next to this HTML file).
  // Leave "" to use the built-in soft placeholder melody so the player works immediately.
  songUrl: "m/Maafi_From_Pritam_And_Pedro.mp3", // ← direct link to your song (or leave "" for placeholder)
  songTitle: "Maafi_From_Pritam_And_Pedro",        // ← song name shown in the player

  // 💌 APOLOGY: each string is one paragraph. Replace with your own words.
  letter: [
    "I’m so sorry. I know my words and my actions hurt you, and nothing I say can undo that. I’ve spent every hour since thinking about how I made you feel, and I hate that I was the reason for your pain.",
    "You mean the world to me. You are the first person I want to tell good news to and the one I reach for on bad days. I took that for granted, and I was wrong. You deserve patience, honesty and care, always.",
    "I’m not asking you to forget what happened. I’m asking for a chance to show you, not just tell you, that I’ve learned. I promise to listen better, to pause before I speak, and to choose us over my pride every single time."
  ],

  // 📸 PHOTOS: replace each src with your own image link (e.g. "photos/us1.jpg").
  // Leave src "" to show a pretty placeholder. Edit the handwritten captions too.
  photos: [
    { src: "./img/WhatsApp Image 2026-11-29 at 11.24.51 AM.jpeg", caption: "Sorry ✨" },
    { src: "./img/WhatsApp Image 2026-11-29 at 11.24.52 AM (1).jpeg", caption: "Sorry  ✨" },
    { src: "./img/WhatsApp Image 2026-11-29 at 11.24.52 AM.jpeg", caption: "sorry ✨" },
    // { src: "", caption: "Cozy nights in 🕯️" },
    // { src: "", caption: "My favourite smile 💖" },
    // { src: "", caption: "Our forever 💍" }
  ],

  question: "Will you forgive me and let me make it up to you?",
  finalMessage: "Thank you for giving me another chance. I love you endlessly! 💖"
};
/* ===================== END OF EDIT ZONE ===================== */

const $ = s => document.querySelector(s);

/* ---------- Fill in text ---------- */
$('#letterBox').innerHTML = `<p><strong>Dear ${CONFIG.partnerName},</strong></p>` +
  CONFIG.letter.map(p => `<p>${p}</p>`).join('') + `<p class="sign">Yours, ${CONFIG.yourName} ❤️</p>`;
$('#question').textContent = CONFIG.question;
$('#final-msg').textContent = CONFIG.finalMessage;
$('#songTitle').textContent = CONFIG.songTitle;

/* ---------- Hero typewriter ---------- */
(function(){
  const text = `I’m so sorry, ${CONFIG.partnerName}...`; let i = 0;
  const el = $('#typed');
  (function tick(){ el.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(tick, 110); })();
})();

/* ---------- Placeholder photos (pretty gradient SVGs – no files needed) ---------- */
function placeholder(i){
  const pal = [['#f4a6b8','#7a1535'],['#e0bd78','#b3224d'],['#f9d5dc','#a3345b'],['#c9748f','#3a0e27'],['#ffd8a8','#d6336c'],['#e9a6c9','#5a1226']][i % 6];
  const em = ['💞','🌹','🌙','🕊️','🌸','💍'][i % 6];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${pal[0]}'/><stop offset='1' stop-color='${pal[1]}'/></linearGradient></defs><rect width='400' height='400' fill='url(#g)'/><text x='200' y='235' font-size='120' text-anchor='middle'>${em}</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}
$('#gallery').innerHTML = CONFIG.photos.map((p, i) =>
  `<figure class="polaroid reveal" style="--r:${(i%2?1:-1)*(2+i%3*1.5)}deg;transition-delay:${i*.1}s">
     <img src="${p.src || placeholder(i)}" alt="${p.caption}" loading="lazy">
     <figcaption>${p.caption}</figcaption></figure>`).join('');

/* ---------- Scroll reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.2});
function observeAll(){ document.querySelectorAll('.reveal').forEach(el => io.observe(el)); }
observeAll();

/* ---------- Background: twinkling stars + rising hearts ---------- */
const bg = $('#bg');
for (let i = 0; i < 60; i++){
  const s = document.createElement('div'); s.className = 'star';
  s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*3}s`;
  bg.appendChild(s);
}
const hearts = ['❤','💗','💖','🌸','✨'];
function spawnHeart(){
  const h = document.createElement('div'); h.className = 'heart';
  h.textContent = hearts[Math.floor(Math.random()*hearts.length)];
  const d = 9 + Math.random()*9;
  h.style.cssText = `left:${Math.random()*100}%;font-size:${12+Math.random()*22}px;--dx:${(Math.random()-.5)*160}px;animation-duration:${d}s;color:#f4a6b8`;
  bg.appendChild(h); setTimeout(() => h.remove(), d*1000);
}
setInterval(spawnHeart, 700); for (let i = 0; i < 8; i++) setTimeout(spawnHeart, i*200);

/* ---------- The runaway "No" button ---------- */
const no = $('#no'), yes = $('#yes'); let dodges = 0;
function dodge(e){
  if (e) e.preventDefault();
  const w = no.offsetWidth, h = no.offsetHeight, pad = 12;
  no.style.position = 'fixed';
  no.style.left = (pad + Math.random()*(innerWidth - w - pad*2)) + 'px';
  no.style.top  = (pad + Math.random()*(innerHeight - h - pad*2)) + 'px';
  yes.style.setProperty('--s', Math.min(1 + ++dodges*.06, 1.5)); // "Yes" slowly grows 😉
}
['pointerenter','pointerdown','touchstart','focus','click'].forEach(ev => no.addEventListener(ev, dodge, {passive:false}));

/* ---------- "Yes" → celebration ---------- */
yes.addEventListener('click', () => {
  $('#btns').style.display = 'none'; no.style.display = 'none';
  $('#question').textContent = 'Thank you ❤️';
  $('#final-msg').classList.add('show');
  const bits = ['❤️','💖','💗','🌸','✨','🎉','💕'];
  for (let i = 0; i < 140; i++){
    const c = document.createElement('div'); c.textContent = bits[i % bits.length];
    c.style.cssText = `position:fixed;z-index:200;pointer-events:none;top:-30px;left:${Math.random()*100}vw;font-size:${16+Math.random()*26}px`;
    document.body.appendChild(c);
    c.animate([{transform:'translateY(0) rotate(0)',opacity:1},{transform:`translate(${(Math.random()-.5)*200}px,105vh) rotate(${Math.random()*720}deg)`,opacity:.9}],
      {duration:3000+Math.random()*3500, delay:Math.random()*1500, easing:'ease-in', fill:'forwards'}).onfinish = () => c.remove();
  }
});

/* ---------- Music player (AUTOPLAY) ---------- */
const player = $('#player'), pp = $('#pp');
let playing = false, userPaused = false, audio = null, ctx = null, timer = null;

// 🎵 Your custom song plays here when CONFIG.songUrl is set.
if (CONFIG.songUrl){ audio = new Audio(CONFIG.songUrl); audio.loop = true; }

// Built-in placeholder: a soft, looping synth lullaby (used only when songUrl is empty)
const notes = [220,261.6,329.6,261.6, 174.6,220,261.6,220, 261.6,329.6,392,329.6, 196,246.9,293.7,246.9]; let n = 0;
function pluck(){
  const o = ctx.createOscillator(), g = ctx.createGain(), f = notes[n++ % notes.length];
  o.type = 'sine'; o.frequency.value = f; o.connect(g); g.connect(ctx.destination);
  g.gain.setValueAtTime(0, ctx.currentTime); g.gain.linearRampToValueAtTime(.15, ctx.currentTime + .05);
  g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + 1.6); o.start(); o.stop(ctx.currentTime + 1.7);
}

function setUI(on){ playing = on; player.classList.toggle('playing', on); pp.textContent = on ? '❚❚' : '▶'; }

// Returns true if music actually started (browsers may block it until the visitor interacts)
async function startMusic(){
  if (audio){
    try { await audio.play(); } catch(e){ return false; }
  } else {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    try { await ctx.resume(); } catch(e){}
    if (ctx.state !== 'running') return false;
    if (!timer){ pluck(); timer = setInterval(pluck, 480); }
  }
  setUI(true); removeUnlock(); return true;
}
function stopMusic(){
  if (audio) audio.pause();
  clearInterval(timer); timer = null; setUI(false);
}

// Play / pause button
pp.addEventListener('click', () => {
  if (playing){ userPaused = true; stopMusic(); }
  else { userPaused = false; startMusic(); }
});

/* AUTOPLAY: 1) try immediately on page load.
   2) Browsers (Chrome, Safari, mobile) block sound until the visitor touches the page,
      so if blocked, music starts on the very FIRST tap / click / key press anywhere. */
const unlockEvents = ['pointerdown','touchend','click','keydown'];
function unlock(e){
  if (userPaused || playing) return;
  if (e.target.closest && e.target.closest('#player')) return;   // the player button handles itself
  startMusic();
}
function removeUnlock(){ unlockEvents.forEach(ev => document.removeEventListener(ev, unlock, true)); }
unlockEvents.forEach(ev => document.addEventListener(ev, unlock, true));
window.addEventListener('load', startMusic);
