let seconds = 5;

const timer = setInterval(() => {
    console.log("Time remaining:", seconds);

    seconds--;

    if (seconds < 0) {
        clearInterval(timer);
        console.log("Countdown finished!");
    }
}, 1000);

// Debugging: I ran the program and observed that the timer
// stopped immediately. I checked the comparison condition,
// found that > was incorrect, and changed it to <.
