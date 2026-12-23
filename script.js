// Мобильная навигация

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.getElementById("site-nav");

if (navToggle && siteNav) {
    const mobileScreen = window.matchMedia("(max-width: 700px)");

    function updateNavigation() {
        const collapsed = mobileScreen.matches;

        siteNav.classList.toggle("is-collapsed", collapsed);
        navToggle.setAttribute("aria-expanded", String(!collapsed));
    }

    updateNavigation();
    mobileScreen.addEventListener("change", updateNavigation);

    navToggle.addEventListener("click", function () {
        const collapsed = siteNav.classList.toggle("is-collapsed");
        navToggle.setAttribute("aria-expanded", String(!collapsed));
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            if (mobileScreen.matches) {
                siteNav.classList.add("is-collapsed");
                navToggle.setAttribute("aria-expanded", "false");
            }
        });
    });
}


// Фильтры меню

const filters = document.querySelectorAll(".filter");
const menuCards = document.querySelectorAll(
    "#menu-grid .dish"
);

filters.forEach(function (button) {
    button.addEventListener("click", function () {
        const category = button.dataset.filter;

        filters.forEach(function (item) {
            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        menuCards.forEach(function (card) {
            card.hidden =
                category !== "all" &&
                card.dataset.category !== category;
        });
    });
});


// Демонстрационная форма бронирования

const bookingForm = document.getElementById("booking-form");

if (bookingForm) {
    const dateInput = document.getElementById("date");
    const guestInput = document.getElementById("guest");
    const timeInput = document.getElementById("time");
    const guestsInput = document.getElementById("guests");
    const message = document.getElementById("booking-message");

    function getLocalDate() {
        const now = new Date();

        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    dateInput.min = getLocalDate();

    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = guestInput.value.trim();
        const date = dateInput.value;
        const time = timeInput.value;
        const guests = guestsInput.value;

        if (!name) {
            message.textContent = "Введіть ваше ім’я.";
            guestInput.focus();
            return;
        }

        if (date < getLocalDate()) {
            message.textContent = "Оберіть сьогоднішню або майбутню дату.";
            return;
        }

        const visit = new Date(`${date}T${time}`);

        if (visit <= new Date()) {
            message.textContent = "Оберіть майбутній час візиту.";
            return;
        }

        const formattedDate = date.split("-").reverse().join(".");

        message.textContent =
            `Дякуємо, ${name}! ` +
            `Дані візиту — ${formattedDate}, о ${time}, ` +
            `гостей — ${guests}. ` +
            `Це демонстрація, заявку не надіслано.`;
    });
}