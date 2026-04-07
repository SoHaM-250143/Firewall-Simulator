// Toggle dark mode on/off
document.getElementById('darkModeToggle').addEventListener('change', () => {
  document.body.classList.toggle('dark-mode');
});

function simulateRule() {
  const ip = document.getElementById('ip').value.trim();
  const port = document.getElementById('port').value.trim();
  const protocol = document.getElementById('protocol').value.trim();

  const resultEl = document.getElementById('result');
  const spinner = document.getElementById('spinner');
  resultEl.textContent = '';
  resultEl.className = '';

  if (!ip || !port || !protocol) {
    resultEl.textContent = 'Please fill in all fields.';
    resultEl.className = 'text-warning';
    return;
  }

  spinner.classList.remove('d-none');

  fetch('http://127.0.0.1:5000/simulate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ip, port, protocol }),
  })
    .then((response) => response.json())
    .then((data) => {
      spinner.classList.add('d-none');
      resultEl.textContent = data.result;
      resultEl.classList.add(data.result.toLowerCase()); // add .allow or .deny class
    })
    .catch((error) => {
      spinner.classList.add('d-none');
      resultEl.textContent = 'Error contacting server.';
      resultEl.className = 'text-danger';
    });
}
