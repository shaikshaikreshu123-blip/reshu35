// Digital Clock Function

function showTime() {

    // Get current date and time

    let now = new Date();

    // Get hours, minutes and seconds

    let hours = now.getHours();

    let minutes = now.getMinutes();

    let seconds = now.getSeconds();

    // AM or PM

    let ampm = hours >= 12 ? "PM" : "AM";

    // Convert 24-hour format to 12-hour format

    hours = hours % 12;

    hours = hours === 0 ? 12 : hours;

    // Add zero before single digits

    hours = hours < 10 ? "0" + hours : hours;

    minutes = minutes < 10 ? "0" + minutes : minutes;

    seconds = seconds < 10 ? "0" + seconds : seconds;

    // Display time

    document.getElementById("clock").innerHTML =
        hours + ":" + minutes + ":" + seconds;

    document.getElementById("ampm").innerHTML = ampm;

    // Display date

    let date = now.toLocaleDateString("en-US", {

        day: "numeric",
        month: "long",
        year: "numeric"

    });

    document.getElementById("date").innerHTML = date;

    // Display day

    let day = now.toLocaleDateString("en-US", {

        weekday: "long"

    });

    document.getElementById("day").innerHTML = day;

    // Greeting message

    let greeting;

    let currentHour = now.getHours();

    if (currentHour < 12) {

        greeting = "Good Morning! ☀️";

    }

    else if (currentHour < 17) {

        greeting = "Good Afternoon! 🌤️";

    }

    else if (currentHour < 21) {

        greeting = "Good Evening! 🌆";

    }

    else {

        greeting = "Good Night! 🌙";

    }

    document.getElementById("greeting").innerHTML = greeting;

}

// Update clock every second

setInterval(showTime, 1000);

// Display immediately

showTime();


// Dark and Light Theme

function changeTheme() {

    document.body.classList.toggle("light-mode");

    let button = document.getElementById("themeBtn");

    if (document.body.classList.contains("light-mode")) {

        button.innerHTML = "☀️ Light Mode";

    }

    else {

        button.innerHTML = "🌙 Dark Mode";

    }

}