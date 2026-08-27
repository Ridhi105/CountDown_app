console.log("Countdown App Ready - Task 6");

let seconds = 5;

const timer = setInterval(() => {
    console.log(`Time remaining: ${seconds}`);

    seconds--;

    if (seconds < 0) {
        clearInterval(timer);
        console.log("Countdown finished!");
    }
}, 1000);