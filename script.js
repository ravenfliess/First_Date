const card = document.getElementById("card");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

let scale = 1;

/* 🎯 3D tilt */
document.addEventListener("mousemove", (e) => {
    let x = (window.innerWidth / 2 - e.pageX) / 25;
    let y = (window.innerHeight / 2 - e.pageY) / 25;

    card.style.transform = `
        translate(-50%, -50%) 
        perspective(1000px)
        rotateY(${x}deg)
        rotateX(${y}deg)
    `;
});

/* 💬 Messages */
const noTexts = [
    "Are you sure? 🥺",
    "Really sure? 😢",
    "You'll think about it? 🤔",
    "I'll be really sad... 😭",
    "Okay this is serious 😳",
    "Okay… but I really wanted this with you ❤️",
    "Last chance baby 💗",
    "You can't escape 😈"
];

let index = 0;

/* ❌ NO click */
noBtn.addEventListener("click", () => {

    // If still messages left
    if (index < noTexts.length) {

        // Change text
        noBtn.innerText = noTexts[index];
        index++;

        // Grow YES
        scale += 0.1;
        yesBtn.style.transform = `scale(${scale})`;

        // Shake
        noBtn.classList.add("shake");
        setTimeout(() => noBtn.classList.remove("shake"), 300);

    } else {
        // 💥 FINAL STATE → NO becomes YES

        noBtn.innerText = "YES 😍";
        noBtn.style.background = "linear-gradient(45deg, #ff4d6d, #ff758c)";
        noBtn.style.boxShadow = "0 5px 20px rgba(255,77,109,0.5)";
        noBtn.style.transform = "scale(1.2)";

        // remove old click behavior
        noBtn.replaceWith(noBtn.cloneNode(true));

        // reselect new button
        const newBtn = document.querySelectorAll("button")[1];

        // make it behave like YES
        newBtn.addEventListener("click", () => {
            window.location.href = "celebration.html";
        });
    }
});

/* 💖 YES click */
yesBtn.addEventListener("click", () => {
    window.location.href = "celebration.html";
});

/* 💖 Floating hearts */
const heartsContainer = document.createElement("div");
heartsContainer.classList.add("hearts");
document.body.appendChild(heartsContainer);

const emojis = ["💖","💕","💘","💓","💗","💞"];

function createHeart() {
    const heart = document.createElement("span");
    heart.innerText = emojis[Math.floor(Math.random() * emojis.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 5 + 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(createHeart, 500);