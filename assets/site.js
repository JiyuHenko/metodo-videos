'use strict';

const byId = id => document.getElementById(id);
const menu = byId('menu');
const nav = byId('navegacao');

function toggleMenu(visible) {
  nav.classList.toggle('open', visible);
  menu.setAttribute('aria-expanded', String(visible));
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', e => {
  if (!menu.contains(e.target) && !nav.contains(e.target)) toggleMenu(false);
});

const cinema = byId('cinema');
const video = cinema.querySelector('video');
const source = video.querySelector('source').src;
let media;
let request = 0;

// Um único arquivo pequeno permite saltar direto para cada cena mesmo sem HTTP Range.
async function loadMovie() {
  if (location.protocol === 'file:') return source;
  const response = await fetch(source);
  if (!response.ok) throw new Error('Vídeo indisponível');
  return URL.createObjectURL(await response.blob());
}

document.querySelectorAll('a[data-start]').forEach(link => {
  link.addEventListener('click', async e => {
    if (!cinema.showModal || !video.canPlayType('video/mp4') || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const id = ++request;
    cinema.showModal();
    if (!media) {
      cinema.classList.add('pending');
      media = loadMovie().catch(() => source);
    }
    const url = await media;
    cinema.classList.remove('pending');
    if (id !== request || !cinema.open) return;
    if (video.src !== url) video.src = url;
    const seek = () => {
      if (id === request) video.currentTime = Number(link.dataset.start);
    };
    if (video.readyState >= 1) seek();
    else video.addEventListener('loadedmetadata', seek, {once: true});
    video.play().catch(() => { /* Os controles nativos permitem iniciar o vídeo manualmente. */ });
  });
});
byId('exit').addEventListener('click', () => cinema.close());
cinema.addEventListener('click', e => {
  if (e.target === cinema) cinema.close();
});
cinema.addEventListener('close', () => {
  request++;
  video.pause();
  cinema.querySelector('details').open = false;
});

const ideas = [
  ['Uma astronauta', 'um guarda-chuva', 'Começa a chover de baixo para cima dentro da nave'],
  ['Um carteiro fantasma', 'uma carta sem endereço', 'A carta traz a assinatura de quem está lendo'],
  ['Uma raposa de óculos', 'um mapa de bolso', 'O mapa muda de lugar cada vez que ela pisca'],
  ['Um dragão com soluço', 'um cubo de gelo', 'De dentro do gelo sai uma faísca que também soluça'],
  ['Uma formiguinha', 'uma coroa minúscula', 'Um castelo inteiro surge debaixo de uma folha'],
  ['Um gato detetive', 'uma chave de chocolate', 'A porta se abre antes que a chave derreta'],
  ['O rei Pudim', 'uma colher', 'Uma patinha misteriosa responde de dentro de um ovo']
];
const fields = ['who', 'what', 'end'].map(byId);
const promptBox = byId('prompt');
const feedback = byId('feedback');
let last = ideas.length - 1;
let format = 'story';
for (const option of ['story', 'ai']) {
  byId(option).addEventListener('click', () => {
    format = option;
    byId('story').setAttribute('aria-pressed', String(format === 'story'));
    byId('ai').setAttribute('aria-pressed', String(format === 'ai'));
    byId('copy-label').textContent = format === 'story' ? 'Copiar roteiro' : 'Copiar prompt';
    buildPrompt();
  });
}
function buildPrompt() {
  const [person, item, ending] = fields.map(field => field.value.trim() || field.defaultValue);
  const twist = /[.!?…]$/.test(ending) ? ending : ending + '.';
  const sceneText = [
    '00–06 s · O pedido\n' + person + ' olha direto para a câmera. “Alguém tem ' + item + '?” Uma mão aparece com o objeto.',
    '06–11 s · As batidas\nA câmera desce até o chão. Três toques com o objeto. Silêncio. Do outro lado, alguém responde no mesmo ritmo.',
    '11–18 s · A revelação\nA câmera acompanha o olhar de surpresa. ' + twist + ' Corte para preto na última batida.'
  ];
  const promptText = [
    'Escreva um roteiro original em português do Brasil para uma animação 3D vertical de 18 segundos, em três cenas.',
    'De 0 a 6 s — ' + person + ' pede ' + item + '. Abra com a fala do pedido.',
    'De 6 a 11 s — Mostre uma ação com o objeto. Inclua um som inesperado e uma pausa para a reação.',
    'De 11 a 18 s — ' + twist + ' Termine com uma pista visual para a continuação.',
    'Em cada cena, indique o enquadramento, o movimento, a fala e uma legenda curta.'
  ];
  promptBox.textContent = (format === 'story' ? sceneText : promptText).join('\n\n');
  feedback.textContent = '';
}
fields.forEach(field => field.addEventListener('input', buildPrompt));
byId('shuffle').addEventListener('click', () => {
  last = (last + 1 + Math.floor(Math.random() * (ideas.length - 1))) % ideas.length;
  fields.forEach((field, i) => field.value = ideas[last][i]);
  buildPrompt();
  feedback.textContent = 'Nova combinação pronta!';
});
byId('copy').addEventListener('click', async () => {
  let copied = false;
  try {
    await navigator.clipboard.writeText(promptBox.textContent);
    copied = true;
  } catch {
    const range = document.createRange();
    range.selectNodeContents(promptBox);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    try { copied = document.execCommand('copy'); } catch {}
    if (copied) selection.removeAllRanges();
  }
  feedback.textContent = copied ? (format === 'story' ? 'Roteiro copiado!' : 'Prompt copiado! Cole no seu chat de IA.') : 'Texto selecionado. Use a opção Copiar do seu dispositivo.';
});
buildPrompt();

