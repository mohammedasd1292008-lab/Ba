// ===============================
// موعد الزفاف
// 13 أغسطس 2026 - الساعة 8:00 مساءً
// ===============================

const weddingDate = new Date("2026-08-13T20:00:00").getTime();

const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

function updateCountdown() {

    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance <= 0) {

        document.querySelector(".countdown").innerHTML = `
            <h2 style="grid-column:1/-1;color:#FFD700;">
                🎉 ألف مبروك.. بارك الله لهما وبارك عليهما وجمع بينهما في خير 🎉
            </h2>
        `;

        clearInterval(timer);
        return;
    }

    const d = Math.floor(distance / (1000 * 60 * 60 * 24));

    const h = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const m = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const s = Math.floor(
        (distance % (1000 * 60)) /
        1000
    );

    days.textContent = String(d).padStart(2, "0");
    hours.textContent = String(h).padStart(2, "0");
    minutes.textContent = String(m).padStart(2, "0");
    seconds.textContent = String(s).padStart(2, "0");
}

updateCountdown();

const timer = setInterval(updateCountdown, 1000);

// ===============================
// زر تأكيد الحضور
// ===============================

document
.getElementById("confirmBtn")
.addEventListener("click", function () {

    const guestName = prompt("اكتب اسمك لتأكيد الحضور");

    if (!guestName) return;

    const message =
`السلام عليكم
أؤكد حضوري لحفل زفاف
نعمان ❤️ بسنت

الاسم:
${guestName}`;

    const url =
`https://wa.me/201035892082?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");

});

// ===============================
// زر الموقع
// ===============================

document
.getElementById("locationBtn")
.addEventListener("click", function (e) {

    e.preventDefault();

    // ضع رابط Google Maps هنا
    window.open(
        "https://maps.google.com",
        "_blank"
    );

});