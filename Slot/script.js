const pullButton = document.getElementById("Pull");
const container = pullButton.parentElement;
const Slots = {
    Slot1: document.getElementById("Slot1"),
    Slot2: document.getElementById("Slot2"),
    Slot3: document.getElementById("Slot3")
}

let Slot_URL = ["Cornifer.png","Grim.png","Hornet.png","King.png","Knight.png","Queen.png","Radiance.png","Shadow.png","Sly.png","Void-entity.png","Zote.png"];

let dragging = false;
let offsetY = 0;
let Rolling = false;

pullButton.addEventListener("pointerdown", (event) => {
    dragging = true;
    offsetY = event.clientY - pullButton.getBoundingClientRect().top;
    pullButton.setPointerCapture(event.pointerId);
});

pullButton.addEventListener("pointermove", (event) => {
    if (!dragging) return;

    pullButton.style.transition = "0s";

    const rect = container.getBoundingClientRect();
    let y = event.clientY - rect.top - container.clientTop - offsetY;

    const maxY = container.clientHeight - pullButton.offsetHeight - 20;
    y = Math.max(0, Math.min(y, maxY));

    if (pullButton.style.top == "450px") Roll();

    pullButton.style.top = y + "px";
});

pullButton.addEventListener("pointerup", () => ReturnPullPosition());
pullButton.addEventListener("pointercancel", () => ReturnPullPosition());

function ReturnPullPosition(){
    dragging = false;
    pullButton.style.top = "0px";
    pullButton.style.transition = "0.5s";
}

function Roll(){
    if (Rolling) return;
    Rolling = true;

    const slots = [Slots.Slot1, Slots.Slot2, Slots.Slot3];
    let delay = 0;

    for (const slot of slots) {
        for (let i = 0; i < 9; i++) {
            setTimeout(() => {
                const zufall = Math.floor(Math.random() * Slot_URL.length);
                slot.src = "Slots/" + Slot_URL[zufall];
            }, delay);
            delay += 100;
        }
    }

    setTimeout(() => {
        ReturnPullPosition();
        Rolling = false;
    }, delay);
}
