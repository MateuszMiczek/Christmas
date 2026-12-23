// Replaces the original generated tune with Cicha Noc.
window.addEventListener('DOMContentLoaded', () => {
  const oldButton = document.getElementById('music');
  if (!oldButton) return;
  const button = oldButton.cloneNode(true);
  oldButton.replaceWith(button);
  const audio = new Audio('Cicha_Noc.wav');
  audio.loop = true;
  button.textContent = '♫ Włącz „Cichą noc”';
  button.addEventListener('click', async () => {
    if (!audio.paused) {
      audio.pause();
      button.textContent = '♫ Włącz „Cichą noc”';
      button.setAttribute('aria-pressed', 'false');
    } else {
      try {
        await audio.play();
        button.textContent = '♫ Wyłącz „Cichą noc”';
        button.setAttribute('aria-pressed', 'true');
      } catch (error) { button.textContent = 'Nie można odtworzyć muzyki'; }
    }
  });
});
