alert("JavaScript Connected!");

function nextPage(number) {

    // Hide all pages
    let pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    // Show next page
    let next = document.getElementById("page" + number);

    if (next) {
        next.classList.add("active");
    }

    // Reset NO button
    let noBtn = document.getElementById("noBtn");

    if (noBtn) {
        noBtn.style.transform = "translate(0, 0)";
    }

    if (number === 5) {
        createConfetti();
    }
}


// NO button movement
function moveNo() {

    let noBtn = document.getElementById("noBtn");

    let x = Math.random() * 200 - 100;
    let y = Math.random() * 150 - 75;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;
}


// Confetti effect
function createConfetti() {

    let emojis = ["🎉", "💗", "✨", "🎊", "🥳"];

    for (let i = 0; i < 40; i++) {

        let item = document.createElement("div");

        item.innerHTML =
            emojis[Math.floor(Math.random() * emojis.length)];

        item.style.position = "fixed";
        item.style.left = Math.random() * 100 + "vw";
        item.style.top = "-30px";
        item.style.fontSize = "25px";
        item.style.zIndex = "9999";

        document.body.appendChild(item);

        let animation = item.animate(
            [
                { transform: "translateY(0)", opacity: 1 },
                { transform: "translateY(100vh)", opacity: 0 }
            ],
            {
                duration: 3000,
                easing: "linear"
            }
        );

        animation.onfinish = function() {
            item.remove();
        };
    }
}