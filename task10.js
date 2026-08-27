function checkTimeLeftPromise(seconds) {
    return new Promise((resolve, reject) => {

        if (seconds < 0) {
            reject("Invalid duration");
            return;
        }

        setTimeout(() => {
            resolve(seconds);
        }, 1000);
    });
}

checkTimeLeftPromise(5)
    .then((remaining) => {
        console.log("Time remaining:", remaining);
    })
    .catch((error) => {
        console.log("Error:", error);
    });