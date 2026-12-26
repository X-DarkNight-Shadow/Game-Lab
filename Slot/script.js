/*
    1. Invincible, Fearless, Sensual, Mysterious, Enchanting, Vigorous, Diligent, Overwhelming, Gorgeous, Passionate, Terrifying, Beautiful, Powerful Grey Prince Zote
    2. Void entity
    3. The Knight
    4. Radiance
    5. The Pale King
    6. The White Lady
    7. Nightmare King Grimm
    8. Hornet
    9. Sly
    10. Shadow
    11. Cornifer
*/

const Pull_display = document.getElementById("Pulls");
const pullButton = document.getElementById("Pull");
const container = pullButton.parentElement;

const Slots = {
    Slot1: document.getElementById("Slot1"),
    Slot2: document.getElementById("Slot2"),
    Slot3: document.getElementById("Slot3")
}

const konto = document.getElementById("Balance");

const Values = {
    "Cornifer.png": 0.01,
    "Shadow.png": 0.05,
    "Sly.png": 0.1,
    "Hornet.png": 0.15,
    "Grim.png": 0.25,
    "Queen.png": 0.4,
    "King.png": 0.8,
    "Radiance.png": 1.5,
    "Knight.png": 2.5,
    "Void-entity.png": 3.8,
    "Zote.png": 6,
}


let Money = 100;

let Slot_URL = ["Cornifer.png","Grim.png","Hornet.png","King.png","Knight.png","Queen.png","Radiance.png","Shadow.png","Sly.png","Void-entity.png","Zote.png"];

let dragging = false;
let offsetY = 0;
let Rolling = false;

let Pulls = 0;

let pulled = [];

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
    pullButton.style.transition = "3s";
    pullButton.style.top = "0px";
    setTimeout(() => {
        pullButton.style.transition = "0.2s";
    }, 3000);
}

function Roll(){
    if (Rolling) return;
    if (Money <= 0) return;

    Rolling = true;
    Money -= 10;
    pulled = [];

    Pulls++;

    const slots = [Slots.Slot1, Slots.Slot2, Slots.Slot3];
    let delay = 0;

    for (const slot of slots) {
        for (let i = 0; i < 9; i++) {
            setTimeout(() => {
                const zufall = Math.floor(Math.random() * Slot_URL.length);
                slot.src = "Slots/" + Slot_URL[zufall];
                if (i == 8) pulled.push(Slot_URL[zufall]);
            }, delay);
            delay += 100;
        }
    }

    setTimeout(() => {
        ReturnPullPosition();
        Rolling = false;

        for (const url of Slot_URL){
            Money += Values[url] * (Count(pulled, url) * 2);
        }
        
    }, delay);
}

function Count(array, target){
    let count = 0;

    for (const object of array){
        if (object == target) count++;
    }

    return count;
}

function Visual_Update(){
    requestAnimationFrame(Visual_Update);
    konto.textContent = String("Balance:  " + (Math.round(Money * 100)) / 100);
    Pull_display.textContent = String("Pulls: " + Pulls);
}

Visual_Update();