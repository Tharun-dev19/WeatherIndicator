function getWeather() {
  const city = document.getElementById("cityInput").value.trim();

  if (!city) {
    alert("Please enter a city name!");
    return;
  }

  const url = `https://wttr.in/${city}?format=3`;

  fetch(url)
    .then((response) => response.text())
    .then((data) => {
      document.getElementById("weatherResult").innerHTML = `<p>${data}</p>`;
    })
    .catch((error) => {
      console.error("Error fetching weather:", error);
      document.getElementById("weatherResult").innerHTML = `<p>Couldn't fetch weather.</p>`;
    });
}