// Copy buttons next to the commands.
(() => {
  const status = document.createElement('p');
  status.className = 'visually-hidden';
  status.setAttribute('role', 'status');
  document.body.append(status);

  for (const button of document.querySelectorAll('.copy')) {
    const code = button.previousElementSibling;
    const icon = button.querySelector('use');
    let timer;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code.textContent.trim());
      } catch {
        // No clipboard access: select the command so Ctrl+C works.
        getSelection().selectAllChildren(code);
        return;
      }
      button.classList.add('done');
      icon.setAttribute('href', '#i-check');
      status.textContent = 'Copied';
      clearTimeout(timer);
      timer = setTimeout(() => {
        button.classList.remove('done');
        icon.setAttribute('href', '#i-copy');
        status.textContent = '';
      }, 2000);
    });
  }
})();
