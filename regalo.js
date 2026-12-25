const inicio = document.querySelector('#inicio');
const regalo = document.querySelector('#regalo');
const abrir = document.querySelector('#open');
const volver = document.querySelector('#back');
const cartel = document.querySelector('.cartel');

function mostrarRegalo(abierto) {
  document.body.classList.toggle('abierto', abierto);
  inicio.inert = abierto;
  regalo.inert = !abierto;
  requestAnimationFrame(() => {
    (abierto ? cartel : abrir).focus({preventScroll: true});
  });
}
abrir.addEventListener('click', () => mostrarRegalo(true));
volver.addEventListener('click', () => mostrarRegalo(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !regalo.inert) mostrarRegalo(false);
});

// Destellos suaves sobre el terciopelo.
const brillos = document.querySelector('#brillos');
function luz(x, y, tam, opacidad, estrella = false) {
  const punto = document.createElement('i');
  if (estrella) punto.className = 'estrella';
  Object.assign(punto.style, {
    left: x + '%', top: y + '%', width: tam + 'px',
    height: (estrella ? 1.4 : 1) * tam + 'px',
    animationDelay: -10 * Math.random() + 's',
    filter: !estrella && tam > 3 ? 'blur(1.5px)' : ''
  });
  punto.style.setProperty('--op', opacidad);
  brillos.append(punto);
}

const cantidad = Math.min(230, Math.round(innerWidth * innerHeight / 5000));
for (let i = 0; i < cantidad; i++) {
  const x = Math.random() * 100;
  const y = Math.random() * 100;
  if (Math.abs(x - 50) < 23 && y > 8 && y < 91) continue;
  luz(x, y, .8 + Math.random() ** 3 * 4.5, .25 + Math.random() * .65);
}
const estrellas = innerWidth > 680
  ? [[28,18,13], [70,26,10], [19,58,16], [27,68,7], [74,54,18], [81,37,8], [65,81,10], [35,85,11]]
  : [[15,11,10], [80,36,13], [8,64,10], [88,75,8], [29,87,9]];
for (const [x,y,tam] of estrellas) {
  luz(x,y,tam,1,true);
}
