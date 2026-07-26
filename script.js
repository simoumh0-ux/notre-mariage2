/* =========================
SUPABASE CONNECTION
========================= */

const SUPABASE_URL = "https://vczhrkixoylrrluctccc.supabase.co";
const SUPABASE_KEY = "sb_publishable_7D57axBqPyobMeToP2RcwQ_XKn-yVgL";

const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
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
MESSAGE
========================= */

/* =========================
SAVE MESSAGE TO SUPABASE
========================= */

async function sendMessage() {

    const message =
        document.getElementById("message").value.trim();

    if (message === "") {

        alert("Veuillez écrire un message 💌");

        return;

    }

    const { error } = await supabaseClient
        .from("messages")
        .insert([
            {
                message: message
            }
        ]);

    if (error) {

        console.error(error);

        alert(
            "Une erreur est survenue. Veuillez réessayer."
        );

        return;

    }

    alert(
        "Merci pour votre message ❤️\n\n" +
        "Votre message a bien été enregistré !"
    );

    document.getElementById("message").value = "";

}
