const lobby = document.querySelector(".lobby");
const scoreLobby = document.querySelector(".score-lobby");

const startBtn = document.getElementById("startGameBtn");
const exitBtn = document.getElementById("exitBtn");

const timerText = document.getElementById("timerText");

const cardImage = document.querySelector(".maxer-image");
const cardName = document.querySelector(".maxer-name");
const cardDescription = document.querySelector(".maxer-description");

const likeBtn = document.getElementById("likeBtn");
const dislikeBtn = document.getElementById("dislikeBtn");

const rateButtons = document.querySelectorAll(".rate-btn");

const likesText = document.querySelector(
    ".card-data-container span:first-child p"
);

const rateText = document.querySelector(
    ".card-data-container span:last-child p"
);

const characters = [
    "sub 3",
    "sub 5",
    "ltn",
    "mtn",
    "htn",
    "chad",
    "true adam"
];

const randomNames = [
    "JawlineGod",
    "HunterEyes",
    "LooksMaxxer",
    "FaceTheory",
    "BoneSmash",
    "AestheticBoy",
    "SigmaMale",
    "RizzMaster",
    "GoldenRatio",
    "MewingKing",
    "PrettyBoy",
    "BlackpillUser",
    "EyeAreaGod",
    "GigaLooks",
    "Mogger",
    "FaceBuilder",
    "CanthalTilt",
    "OrbitalHunter",
    "PSLGod",
    "LooksTheory"
];

const randomDescriptions = [
    "Started looksmaxxing 2 years ago",
    "Gym enjoyer and skincare addict",
    "Trying to achieve hunter eyes",
    "Mewing every day",
    "Focused on self improvement",
    "Rate my facial harmony",
    "Working on jawline definition",
    "Former ugly duckling",
    "Looksmaxxing is a lifestyle",
    "Currently bulking",
    "Future mogger",
    "Improving canthal tilt",
    "Trusting the process",
    "Natural aesthetics",
    "Face card never declines",
    "Trying a new haircut",
    "Self improvement enthusiast",
    "Studying facial aesthetics",
    "Building confidence daily",
    "Dedicated to the grind"
];

let currentCharacter = "";
let timer = null;
let timeLeft = 30;

let stats = {};

function resetStats() {
    stats = {
        total: 0,
        likes: 0,
        dislikes: 0,
        sub3: 0,
        sub5: 0,
        ltn: 0,
        mtn: 0,
        htn: 0,
        chad: 0,
        trueAdam: 0
    };
}

function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function generateCard() {

    currentCharacter = randomItem(characters);

    cardImage.src = `assets/images/${currentCharacter}.png`;

    cardName.textContent = randomItem(randomNames);

    cardDescription.textContent =
        randomItem(randomDescriptions);

    likesText.textContent = random(10, 999);

    let displayedRate;

    switch (currentCharacter) {

        case "sub 3":
            displayedRate = (Math.random() * 2 + 0.5).toFixed(1);
            break;

        case "sub 5":
            displayedRate = (Math.random() * 2 + 2.5).toFixed(1);
            break;

        case "ltn":
            displayedRate = (Math.random() * 1.5 + 4.5).toFixed(1);
            break;

        case "mtn":
            displayedRate = (Math.random() * 1.5 + 6).toFixed(1);
            break;

        case "htn":
            displayedRate = (Math.random() * 1 + 7.5).toFixed(1);
            break;

        case "chad":
            displayedRate = (Math.random() * 1 + 8.5).toFixed(1);
            break;

        case "true adam":
            displayedRate = (Math.random() * 0.5 + 9.5).toFixed(1);
            break;
    }

    rateText.textContent = `${displayedRate}/10`;
}

function getStatsText() {
    return `
Всего правильных: ${stats.total}

Sub 3: ${stats.sub3}
Sub 5: ${stats.sub5}
LTN: ${stats.ltn}
MTN: ${stats.mtn}
HTN: ${stats.htn}
Chad: ${stats.chad}
True Adam: ${stats.trueAdam}

Лайков: ${stats.likes}
Дизлайков: ${stats.dislikes}
`;
}

function finishGame() {

    clearInterval(timer);

    alert(
        `Время вышло!\n${getStatsText()}`
    );

    scoreLobby.style.display = "none";
    lobby.style.display = "flex";
}

function gameOver() {

    clearInterval(timer);

    alert(
        `GAME OVER\n\n${getStatsText()}`
    );

    scoreLobby.style.display = "none";
    lobby.style.display = "flex";
}

function startGame() {

    resetStats();

    lobby.style.display = "none";
    scoreLobby.style.display = "flex";

    timeLeft = 30;

    timerText.textContent = `Время: ${timeLeft} сек`;

    generateCard();

    timer = setInterval(() => {

        timeLeft--;

        timerText.textContent =
            `Время: ${timeLeft} сек`;

        if (timeLeft <= 0) {
            finishGame();
        }

    }, 1000);
}

startBtn.addEventListener("click", startGame);

exitBtn.addEventListener("click", () => {

    clearInterval(timer);

    scoreLobby.style.display = "none";
    lobby.style.display = "flex";
});

likeBtn.addEventListener("click", () => {
    stats.likes++;
});

dislikeBtn.addEventListener("click", () => {
    stats.dislikes++;
});

rateButtons.forEach(button => {

    button.addEventListener("click", () => {

        const answer = button.dataset.rate;

        if (answer === currentCharacter) {

            stats.total++;

            switch (currentCharacter) {

                case "sub 3":
                    stats.sub3++;
                    break;

                case "sub 5":
                    stats.sub5++;
                    break;

                case "ltn":
                    stats.ltn++;
                    break;

                case "mtn":
                    stats.mtn++;
                    break;

                case "htn":
                    stats.htn++;
                    break;

                case "chad":
                    stats.chad++;
                    break;

                case "true adam":
                    stats.trueAdam++;
                    break;
            }

            generateCard();

        } else {

            gameOver();

        }

    });

});