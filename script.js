let interval = null;
let clickCount = 0;

function startChanging() {
    interval = setInterval(() => {
        const randomNumber = Math.floor(Math.random() * 10) + 1;
        document.getElementById("number").innerText = randomNumber;
    }, 200);
}

function stopChanging() {
    clearInterval(interval);
    interval = null;
}

function toggleChange() {
    clickCount++;

    if (clickCount % 2 !== 0) {
        stopChanging();
    }
    else {
        startChanging();
    }
}

startChanging();