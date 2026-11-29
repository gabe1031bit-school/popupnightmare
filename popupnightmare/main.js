
const entryOverlay = document.getElementById("entry-overlay");

entryOverlay?.addEventListener("click", () => {
    entryOverlay.style.display = "none";
    bgMusic.play();
});

const bgMusicButton = new Audio("backgroundmusic.mp3");
bgMusicButton.loop = true;
bgMusicButton.volume = 1; // Adjust between 0.0 and 1.0

const bgMusic = new Audio("peacefulmusic.mp3");
bgMusic.loop = true;
bgMusic.volume = 1;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const notificationMessageUI = document.getElementById("notification-message")

console.log("main.js initialized and ready to go!")

async function checkNotification() {
    if (!("Notification" in window)) {
        return false;
    } else if (Notification.permission === "granted" || Notification.permission === "true"){
        return true;
    } else if (Notification.permission === "denied") {
        return false;
    } else if (Notification.permission === "default"){
        console.log("prob not asked yet...")
        const permission = await Notification.requestPermission();
        return permission === "granted"
    } else {
        return false;
    }
}

function generateTestPopup() {
    const box = document.createElement("div");
    box.innerHTML = `
    <div style="background:#000080; color:white; padding:4px 8px; font-weight:bold; display:flex; justify-content:space-between;">
      <span>POPUP NIGHTMARE!</span>
      <span style="cursor:pointer;" class="close-btn">[X]</span>
    </div>
    <div style="padding:20px; text-align:center; font-weight:bold; font-size:18px;"> fill the
      su-ki-ma!<br>☺ ☺ ☺
    </div>
    `
    ;

    // define random position and retro look and appearance

    let x = Math.random() * Math.max(0, window.innerWidth - 260);
    let y = Math.random() * Math.max(0, window.innerHeight - 130);
    let dx = (Math.random() > 0.5 ? 1 : -1) * 5;
    let dy = (Math.random() > 0.5 ? 1 : -1) * 5;

    Object.assign(box.style, {
        position: "fixed",
        left: x + "px",
        top: y + "px",
        width: "260px",
        background: "white",
        color: "black",
        border: "3px solid black",
        boxShadow: "5px 5px 0px rgba(0,0,0,0.5)",
        fontFamily: "monospace",
        zIndex: 9999,
        userSelect: "none"
    });

    box.querySelector(".close-btn").addEventListener("click", () => {
        if (document.querySelectorAll(".nightmare-box").length < 100000) {
            generateTestPopup();
            generateTestPopup();        
        }
    })

    box.classList.add("nightmare-box");
    document.body.appendChild(box);

    setInterval(() => {
        x += dx;
        y += dy;

        if (x <= 0 || x + box.offsetWidth >= window.innerWidth) {
            dx = -dx;
        }
        if (y <= 0 || y + box.offsetHeight >= window.innerHeight) {
            dy = -dy;
        }

        box.style.left = x + "px";
        box.style.top = y + "px"
        }, 20);

}

function startFlashing() {
    let invert = false;
    setInterval(() => {
        invert = !invert;
        document.body.style.backgroundColor = invert ? "black" : "white";
        document.body.style.color = invert ? "white" : "black";
    }, 250);
}


async function systemCheck() {
    return true;
    // idk why i added this anyways, but im not rewriting my if logic :|
}

async function main() {
    bgMusic.pause();
    bgMusic.currentTime = 0;

    bgMusicButton.play();

    const systemChecks = await systemCheck();
    
    const checkNotifications = await checkNotification();

    if (systemChecks && checkNotifications == true) {
        console.log("all permissions granted!")
        notificationMessageUI.textContent = "yay! all permissions are granted"
    } else if (systemChecks == false) {
        console.log("a system check that we made returned false, make sure all the permissions we need are on!")
        notificationMessageUI.textContent = "a system check that we made returned false, make sure all the permissions we need are on! (btw, systemcheck is literally a function that's just 'return true;' so i dont even know how you did that!!"
    } else if (checkNotifications == false) {
        console.log("notifications are off :( turn them on in your browser settings.")
        notificationMessageUI.textContent = "notifications are off :( turn them on in your browser settings."
        await checkNotification();
    } else if (checkNotifications === "recheck") {
        await checkNotification();
        generateTestPopup();
    } else {
        console.log("unknown error :((")
        return false;
    }

    while (true) {
        document.documentElement.requestFullscreen?.().catch(() => {});
        generateTestPopup();
        startFlashing();
        await wait(100);
    }

}

document.getElementById("start-btn").addEventListener("click", main);
window.addEventListener("beforeunload", (e) => { e.preventDefault(); e.preventDefault = ""; });
