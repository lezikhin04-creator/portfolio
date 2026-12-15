const dialog = document.querySelector('dialog');
const video = dialog.querySelector('video');
const title = dialog.querySelector('h2');
const closeButton = dialog.querySelector('button');

document.querySelectorAll('.preview').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.showModal) return;
    event.preventDefault();
    title.textContent = link.querySelector('h2, h3').textContent;
    video.src = link.href;
    dialog.showModal();
    video.play().catch(() => {});
  });
});

closeButton.addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  video.pause();
  video.removeAttribute('src');
  video.load();
});

