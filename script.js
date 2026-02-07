const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const actions = document.getElementById('actions');
const start = document.getElementById('start');
const final = document.getElementById('final');
const bgm = document.getElementById('bgm');
const toggleAudioBtn = document.getElementById('toggleAudioBtn');
const message = document.getElementById('message');
const collage = document.getElementById('collage');

let noCount = 0;

function moveNo() {
  noCount++;
  const area = actions.getBoundingClientRect();
  const btn = noBtn.getBoundingClientRect();

  const pad = 6;
  const maxX = Math.max(pad, area.width - btn.width - pad);
  const maxY = Math.max(pad, area.height - btn.height - pad);

  const x = Math.floor(Math.random() * maxX);
  const y = Math.floor(Math.random() * maxY);

  noBtn.style.position = 'absolute';
  noBtn.style.left = x + 'px';
  noBtn.style.top = y + 'px';

  const scale = Math.min(1.0 + noCount * 0.06, 1.55);
  yesBtn.style.transform = `scale(${scale})`;
}

// "Proximity" run-away: if cursor gets close, move it
actions.addEventListener('mousemove', (e) => {
  const b = noBtn.getBoundingClientRect();
  const cx = b.left + b.width/2;
  const cy = b.top + b.height/2;
  const dx = e.clientX - cx;
  const dy = e.clientY - cy;
  const dist = Math.sqrt(dx*dx + dy*dy);

  // Trigger radius
  if (dist < 85) moveNo();
});

// Still works on hover + taps
noBtn.addEventListener('mouseenter', moveNo);
noBtn.addEventListener('click', (e) => {
  e.preventDefault();
  moveNo();
});

// start music only after YES click
async function startMusic(){
  try{
    bgm.volume = 0.0;
    bgm.loop = true;
    await bgm.play();
    const target = 0.35;
    const step = 0.02;
    const interval = setInterval(() => {
      bgm.volume = Math.min(target, bgm.volume + step);
      if (bgm.volume >= target) clearInterval(interval);
    }, 120);
  }catch(err){
    console.log('Audio play blocked:', err);
  }
}

// fade-in collage items one-by-one
function revealMedia(){
  const items = Array.from(collage.querySelectorAll('.cardMedia'));
  items.forEach((el, i) => {
    setTimeout(() => el.classList.add('show'), 350 + i * 520);
  });
}

yesBtn.addEventListener('click', async () => {
  // switch screens
  start.classList.add('hidden');
  final.classList.remove('hidden');

  // reset message
  message.classList.remove('showText');
  message.classList.add('hiddenText');

  // reset media
  collage.querySelectorAll('.cardMedia').forEach(el => el.classList.remove('show'));

  await startMusic();

  // show message + media after a short delay
  setTimeout(() => {
    message.classList.remove('hiddenText');
    message.classList.add('showText');
    revealMedia();
  }, 900);

  // ensure user starts at top of final screen
  final.scrollTop = 0;
});

toggleAudioBtn.addEventListener('click', async () => {
  try{
    if (bgm.paused) await bgm.play();
    else bgm.pause();
  }catch(err){ console.log(err); }
});
