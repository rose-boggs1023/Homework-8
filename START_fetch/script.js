// DEV.140 · Week 9 · Lecture 17 · START (slide 13). Type every line with the class.
// The address to order from. Bonus: change latitude and longitude to your own city (search "latitude of" + your city).

const url = "https://api.open-meteo.com/v1/forecast?latitude=43.55&longitude=-96.73&current=temperature_2m&temperature_unit=fahrenheit";

const temp = document.querySelector("#temp");
const advice = document.querySelector("#advice");

fetch(url)
    .then(function(response) {
        if (!response.ok) {
            throw new Error("Weather request failed.");
        }
        return response.json();
    })
    .then(function(data) {
        temp.textContent = data.current.temperature_2m + "°F";

        if (data.current.temperature_2m > 60) {
            advice.textContent = "T-shirt weather!";
        } else {
            advice.textContent = "Grab a jacket.";
        }
    })
    .catch(function(error) {
        temp.textContent = "Weather unavailable.";
        advice.textContent = "Please try again later.";
        console.error("Error fetching weather:", error);
    });

// TODO slide 13, bonus: if the temperature is above 60, put "T-shirt weather!" in #advice.
//   Else, put "Grab a jacket."
