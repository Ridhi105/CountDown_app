function checkTimeLeftCallback(seconds, callback) {
    setTimeout(() => {
        callback(null, seconds);
    }, 1000);
}

checkTimeLeftCallback(5, (err, remaining) => {
    if (err) {
        console.log("Error:", err);
        return;
    }

    console.log("Time remaining:", remaining);
});