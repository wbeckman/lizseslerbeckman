const piano = document.querySelector('[data-piano]');
const AudioContext = window.AudioContext || window.webkitAudioContext;
let context;

if (AudioContext) {
  piano.addEventListener('click', async (event) => {
    const key = event.target.closest('[data-piano-note]');
    if (!key) return;

    context ??= new AudioContext();
    if (context.state === 'suspended') await context.resume();

    const note = context.createOscillator();
    const volume = context.createGain();
    note.frequency.value = 261.63 * 2 ** (Number(key.dataset.pianoNote) / 12);
    volume.gain.value = 0.3;
    note.connect(volume).connect(context.destination);
    note.start();
    note.stop(context.currentTime + 0.3);
  });
}
