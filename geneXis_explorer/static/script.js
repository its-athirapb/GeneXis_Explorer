// Load experiment data
async function loadData() {
  const response = await fetch("/data");
  const data = await response.json();
  displayResults(data);

  const searchBox = document.getElementById("searchBox");
  searchBox.addEventListener("input", () => {
    const filtered = data.filter(exp =>
      exp.title.toLowerCase().includes(searchBox.value.toLowerCase()) ||
      exp.organism.toLowerCase().includes(searchBox.value.toLowerCase()) ||
      exp.description.toLowerCase().includes(searchBox.value.toLowerCase())
    );
    displayResults(filtered);
  });
}

function displayResults(experiments) {
  const container = document.getElementById("results");
  container.innerHTML = "";
  if (experiments.length === 0) {
    container.innerHTML = "<p>No experiments found.</p>";
    return;
  }

  experiments.forEach(exp => {
    const card = `
      <div class="card">
        <h2>${exp.title}</h2>
        <p><b>Organism:</b> ${exp.organism}</p>
        <p><b>Year:</b> ${exp.year}</p>
        <p>${exp.description}</p>
      </div>
    `;
    container.innerHTML += card;
  });
}

// Visualization using Chart.js
async function loadChart() {
  const res = await fetch("/get_data");
  const data = await res.json();

  const ctx = document.getElementById("bioChart").getContext("2d");
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: data.labels,
      datasets: [{
        label: "Experiments per Year",
        data: data.values,
        backgroundColor: ["#7ee787", "#58a6ff", "#ffb86c", "#ff79c6", "#c084fc"]
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: { beginAtZero: true, ticks: { color: "#fff" } },
        x: { ticks: { color: "#fff" } }
      },
      plugins: {
        legend: { labels: { color: "#fff" } }
      }
    }
  });
}

loadData();
loadChart();
