// V8 executes JavaScript code.
// libuv handles asynchronous operations like timers.
// This allows Node.js to continue executing code
// while the timer is running in the background.

console.log("Countdown App Ready");

setTimeout(() => {
    console.log("Timer finished!");
}, 3000);

console.log("Timer started. Node.js can continue working...");