/* =========================
SCROLL TO INVITATION
========================= */

function scrollToInvitation() {
document.getElementById("invitation").scrollIntoView({
behavior: "smooth"
});
}

/* =========================
COUNTDOWN
========================= */

// بدّل التاريخ هنا من بعد
const weddingDate = new Date("August 8, 2026 20:00:00").getTime();

const countdown = setInterval(function () {


const now = new Date().getTime();

const distance = weddingDate - now;

const days = Math.floor(distance / (1000 * 60 * 60 * 24));
const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) /
    (1000 * 60 * 60)
);

const minutes = Math.floor(
    (distance % (1000 * 60 * 60)) /
    (1000 * 60)
);

const seconds = Math.floor(
    (distance % (1000 * 60)) /
    1000
);

document.getElementById("days").innerText = days;
document.getElementById("hours").innerText = hours;
document.getElementById("minutes").innerText = minutes;
document.getElementById("seconds").innerText = seconds;

if (distance < 0) {

    clearInterval(countdown);

    document.getElementById("countdown").innerHTML =
        "<h3>Le grand jour est arrivé ❤️💍</h3>";

}


}, 1000);

/* =========================
FAMILY CHALLENGE
========================= */

/* =========================
FAMILY CHALLENGE
========================= */

let selectedTeam = null;

let scoreMarie = 0;
let scoreMariee = 0;


/* =========================
SELECT TEAM
========================= */

function selectTeam(team) {

    selectedTeam = team;

    const selectedTeamElement =
        document.getElementById("selected-team");

    if (team === "marié") {

        selectedTeamElement.innerText =
            "🤵‍♂️ Vous avez rejoint la Famille du Marié !";

    } else {

        selectedTeamElement.innerText =
            "👰‍♀️ Vous avez rejoint la Famille de la Mariée !";

    }

    showChallenge();

}


/* =========================
CHALLENGES
========================= */

const challenges = [

    {
        question: "Qui a proposé le mariage ? 💍",

        answers: [
            "Le marié 🤵‍♂️",
            "La mariée 👰‍♀️",
            "Les deux ❤️",
            "Surprise 😂"
        ],

        correct: 0
    },


    {
        question: "Qui a dit 'Je t'aime' en premier ? ❤️",

        answers: [
            "Le marié 🤵‍♂️",
            "La mariée 👰‍♀️",
            "Les deux en même temps 😂",
            "Personne 😅"
        ],

        correct: 1
    },


    {
        question: "Où les mariés vont-ils passer leur lune de miel ? ✈️",

        answers: [
            "Maroc 🇲🇦",
            "France 🇫🇷",
            "Turquie 🇹🇷",
            "Secret 🤫"
        ],

        correct: 3
    }

];


let currentChallenge = 0;


/* =========================
SHOW CHALLENGE
========================= */

function showChallenge() {

    if (!selectedTeam) {
        return;
    }

    const challenge =
        challenges[currentChallenge];


    document.getElementById("challenge-question")
        .innerText = challenge.question;


    const answersContainer =
        document.getElementById("challenge-answers");


    answersContainer.innerHTML = "";


    challenge.answers.forEach(function(answer, index) {

        const button =
            document.createElement("button");


        button.innerText = answer;


        button.classList.add(
            "challenge-answer"
        );


        button.onclick = function() {


            // منع الضغط أكثر من مرة
            const allButtons =
                document.querySelectorAll(
                    ".challenge-answer"
                );


            allButtons.forEach(function(btn) {

                btn.disabled = true;

            });


            // الإجابة الصحيحة
            if (index === challenge.correct) {


                button.innerText =
                    "✅ Bonne réponse ! +10 points";


                // فريق العريس
                if (selectedTeam === "marié") {


                    scoreMarie += 10;


                    document.getElementById(
                        "score-marie"
                    ).innerText = scoreMarie;


                }

                // فريق العروسة
                else {


                    scoreMariee += 10;


                    document.getElementById(
                        "score-mariee"
                    ).innerText = scoreMariee;

                }


            }

            // الإجابة الخاطئة
            else {


                button.innerText =
                    "❌ Mauvaise réponse !";

            }

        };


        answersContainer.appendChild(button);

    });

}


/* =========================
NEXT CHALLENGE
========================= */

function nextChallenge() {


    // خاص الضيف يختار الفريق
    if (!selectedTeam) {


        alert(
            "Choisissez d'abord votre famille 🤝"
        );


        return;

    }


    currentChallenge++;


    // باقي الأسئلة
    if (
        currentChallenge <
        challenges.length
    ) {


        showChallenge();

    }


    // سالاو الأسئلة
    else {


        document.getElementById(
            "challenge-question"
        ).innerText =
            "🎉 Défi terminé ! Merci pour votre participation ❤️";


        document.getElementById(
            "challenge-answers"
        ).innerHTML = "";


        document.getElementById(
            "challenge-next"
        ).style.display = "none";

    }

}


/* =========================
MESSAGE
========================= */

function sendMessage() {


const message =
    document.getElementById("message").value;

if (message.trim() === "") {

    alert("Veuillez écrire un message 💌");

    return;

}

alert(
    "Merci pour votre message ❤️\n\n" +
    "Votre message a bien été enregistré !"
);

document.getElementById("message").value = "";


}
