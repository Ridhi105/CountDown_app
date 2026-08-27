// Node.js timers methods used:
// setInterval(), clearInterval(), setTimeout()

let seconds = 5;

console.log("Countdown started!");

const timer = setInterval(() => {
    console.log(seconds);

    seconds--;

    if (seconds < 0) {
        clearInterval(timer);
        console.log("Countdown finished!");
    }
}, 1000);