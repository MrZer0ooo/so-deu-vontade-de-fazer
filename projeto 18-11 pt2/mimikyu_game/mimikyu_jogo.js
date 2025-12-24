const canvas = document.getElementById('battle-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const mimikyu = { x: 150, y: 300, hp: 100, sprite: new Image() };
const gengar = { x: canvas.width - 300, y: 150, hp: 150, sprite: new Image() };

mimikyu.sprite.src = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/778.png';
gengar.sprite.src = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/94.png';

let mistParticles = [];

function createMist() {
  for (let i = 0; i < 60; i++) {
    mistParticles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 50 + 30,
      speed: Math.random() * 0.5 + 0.2
    });
  }
}

function drawMist() {
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  mistParticles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();
    p.x += p.speed * (Math.random() > 0.5 ? 1 : -1);
    if (p.x > canvas.width) p.x = 0;
    if (p.x < 0) p.x = canvas.width;
  });
}

function drawSprites() {
  ctx.drawImage(mimikyu.sprite, mimikyu.x, mimikyu.y, 120, 120);
  ctx.drawImage(gengar.sprite, gengar.x, gengar.y, 120, 120);
}

function chooseAttack(move) {
  const damage = Math.floor(Math.random() * 20) + 10;
  gengar.hp = Math.max(gengar.hp - damage, 0);
  updateHP();
  if (gengar.hp <= 0) return alert('Parabéns amor! com sua ajuda mimikyu conseguiu se livrar de gengar. Aqui suas próximas pistas: [N, D, Â]');

  setTimeout(() => {
    enemyAttack();
  }, 1000);
}

function enemyAttack() {
  const damage = Math.floor(Math.random() * 15) + 5;
  mimikyu.hp = Math.max(mimikyu.hp - damage, 0);
  updateHP();
  if (mimikyu.hp <= 0) alert('Gengar venceu!');
}

function updateHP() {
  document.getElementById('mimikyu-hp').style.width = mimikyu.hp + '%';
  document.getElementById('gengar-hp').style.width = gengar.hp + '%';
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawMist();
  drawSprites();
  requestAnimationFrame(animate);
}

createMist();
animate();
