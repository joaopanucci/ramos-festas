/* Seletor de festa: troca a foto, a cor e já marca a ocasião no formulário */
(() => {
  const stage = document.querySelector('.picker');
  const buttons = [...stage.querySelectorAll('button[data-type]')];
  const pick = (b, prefill) => {
    buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    stage.style.setProperty('--c', b.dataset.color);
    const img = stage.querySelector('img');
    img.src = b.dataset.img;
    img.alt = `Foto ilustrativa: ${b.dataset.type}`;
    stage.querySelector('.say').textContent = b.dataset.text;
    if (prefill) document.querySelector('select[name=type]').value = b.dataset.type;
  };
  buttons.forEach((b) => b.addEventListener('click', () => pick(b, true)));
})();
