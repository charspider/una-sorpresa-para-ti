const inicio = document.querySelector('#inicio');
const regalo = document.querySelector('#regalo');
const abrir = document.querySelector('#open');
const volver = document.querySelector('#back');
const cartel = document.querySelector('.cartel');

function mostrarRegalo(abierto) {
  document.body.classList.toggle('abierto', abierto);
  inicio.inert = abierto;
  regalo.inert = !abierto;
  celebrar(abierto);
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

// Dos ráfagas laterales. El tiempo real mantiene el ritmo en móviles lentos.
const lienzo = document.querySelector('#fiesta');
const movimientoReducido = matchMedia('(prefers-reduced-motion: reduce)');
let fotograma;
function celebrar(abierto) {
  cancelAnimationFrame(fotograma);
  lienzo.width = 0;
  if (!abierto || movimientoReducido.matches) return;
  const ctx = lienzo.getContext('2d');
  if (!ctx) return;
  const ancho = lienzo.clientWidth;
  const alto = lienzo.clientHeight;
  const escala = Math.min(devicePixelRatio, 2);
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  ctx.scale(escala, escala);
  const colores = ['#ffcc55', '#ffe8a3', '#e53144', '#fff4da', '#ff5960', '#edaa2b'];
  const azar = Math.random;
  const piezas = Array.from({length: ancho < 600 ? 98 : 190}, (_, i) => ({
    lado: i % 2,
    demora: .52 + azar() * .34,
    alcance: .06 + azar() ** 1.7 * .86,
    altura: .54 + azar() * .63,
    fase: azar() * 2 * Math.PI,
    giro: 3 + azar() * 7,
    tam: (ancho < 600 ? 3 : 4) + azar() * 4,
    color: colores[Math.floor(azar() * colores.length)],
    estrella: i % 8 === 0
  }));
  const inicioFiesta = performance.now();
  function pintar(ahora) {
    const tiempo = (ahora - inicioFiesta) / 1000;
    ctx.clearRect(0, 0, ancho, alto);
    if (tiempo > 3.6 || movimientoReducido.matches) {
      lienzo.width = 0;
      return;
    }
    for (const p of piezas) {
      const t = tiempo - p.demora;
      if (t <= 0) continue;
      const giro = p.fase + t * p.giro;
      const vuelo = 1 - Math.exp(-2.6 * t);
      const x = ancho * (p.lado + (1 - 2 * p.lado) * p.alcance * vuelo) + 15 * Math.sin(giro);
      const y = alto * (.86 - p.altura * (1 - Math.exp(-3.7 * t)) + .2 * t * t);
      if (y > alto + 20) continue;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(giro);
      ctx.globalAlpha = Math.min(1, (3.6 - tiempo) * 2) * (Math.abs(x / ancho - .5) < .24 ? .6 : 1);
      ctx.fillStyle = p.color;
      const s = p.tam;
      if (p.estrella) {
        ctx.beginPath();
        for (let j = 0; j < 8; j++) {
          const radio = j % 2 ? s * .37 : s * 1.7;
          ctx.lineTo(radio * Math.cos(j * Math.PI / 4), radio * Math.sin(j * Math.PI / 4));
        }
        ctx.fill();
      } else {
        ctx.scale(.18 + .82 * Math.abs(Math.cos(giro * 1.4)), 1);
        ctx.fillRect(-s / 2, -s, s, 2 * s);
      }
      ctx.restore();
    }
    fotograma = requestAnimationFrame(pintar);
  }
  fotograma = requestAnimationFrame(pintar);
}
