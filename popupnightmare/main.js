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
    new Notification("hello!", {
    body: "su-ki-ma!!"
  });
}


async function systemCheck() {
    return true;
    // idk why i added this anyways, but im not rewriting my if logic :|
}

async function main() {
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

}
