function updateCounters() {
  // Simulated reactor numbers
  const counter1 = document.getElementById('counter1');
  const counter2 = document.getElementById('counter2');

  // Generate random numbers (6 digits each)
  const value1 = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
  const value2 = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');

  counter1.textContent = value1;
  counter2.textContent = value2;
}

// Update every 1 second (1000 ms)
setInterval(updateCounters, 1000);

// Initial display
updateCounters();
