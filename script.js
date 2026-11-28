
const nameInput = document.getElementById("nameInput");
const openButton = document.getElementById("openButton");
const againButton = document.getElementById("againButton");

const intro = document.getElementById("intro");
const surprise = document.getElementById("surprise");
const recipientName = document.getElementById("recipientName");
const petalsContainer = document.getElementById("petals");

let petalInterval;

// Membuka hadiah
function openGift() {
    const name = nameInput.value.trim();

    if (!name) {
        nameInput.focus();
        nameInput.placeholder = "Please enter your name ♡";
        return;
    }

    // Memasukkan nama pengguna
    recipientName.textContent = name;

    // Mengganti halaman
    intro.classList.add("hidden");
    surprise.classList.remove("hidden");

    // Memulai animasi amplop
    setTimeout(() => {
        surprise.classList.add("opened");
    }, 300);

    // Memulai animasi kelopak bunga
    startPetals();
}

// Animasi kelopak bunga berjatuhan
function startPetals() {
    clearInterval(petalInterval);

    const symbols = ["✿", "❀", "✽", "♡"];

    petalInterval = setInterval(() => {
        const petal = document.createElement("span");

        petal.classList.add("petal");
        petal.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        petal.style.left = Math.random() * 100 + "vw";
        petal.style.fontSize = (12 + Math.random() * 15) + "px";
        petal.style.animationDuration = (5 + Math.random() * 5) + "s";

        petalsContainer.appendChild(petal);

        setTimeout(() => {
            petal.remove();
        }, 10000);

    }, 350);
}

// Tombol enter
openButton.addEventListener("click", openGift);

nameInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        openGift();
    }
});

// Kembali ke halaman awal
againButton.addEventListener("click", function() {
    clearInterval(petalInterval);
    petalsContainer.innerHTML = "";

    surprise.classList.add("hidden");
    surprise.classList.remove("opened");

    intro.classList.remove("hidden");

    nameInput.value = "";
    nameInput.focus();
});
