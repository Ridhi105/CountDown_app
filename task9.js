let remaining = 5;

// Print remaining seconds every second
const timer = setInterval(() => {
    console.log("Remaining:", remaining);

    if (remaining === 0) {
        clearInterval(timer);
        return;
    }

    remaining--;
}, 1000);

// Show notification when countdown ends
setTimeout(() => {
    console.log("Time's up!");
}, 6000);