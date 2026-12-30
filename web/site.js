(() => {
  const image = document.querySelector('#product-shot');
  fetch('assets/lentera-desktop.jpg.b64')
    .then(response => response.ok ? response.text() : Promise.reject())
    .then(data => { image.src = `data:image/jpeg;base64,${data.trim()}`; })
    .catch(() => {});

  const characters = document.querySelectorAll('.character');
  const caption = document.querySelector('.character-caption');
  for (const button of characters) {
    button.addEventListener('click', () => {
      for (const item of characters) {
        const selected = item === button;
        item.classList.toggle('selected', selected);
        item.setAttribute('aria-pressed', String(selected));
      }
      caption.textContent = `${button.dataset.name} dipilih sebagai ikon pendamping.`;
    });
  }

  document.querySelector('#download-app').addEventListener('click', async event => {
    event.preventDefault();
    const button = event.currentTarget;
    const response = await fetch(button.href);
    if (!response.ok) return;
    const encoded = await response.text();
    const binary = atob(encoded.trim());
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([bytes], {type:'application/zip'}));
    link.download = 'Lentera-0.9.1.0-portable.zip';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });
})();

