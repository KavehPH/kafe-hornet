// Menyknappen: visar och döljer menyn i mobilen
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", function () {
  nav.classList.toggle("open");

  const isOpen = nav.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

// Bokningen: kontrollera fälten innan bokningen skickas
const form = document.querySelector("#booking-form");

if (form) {
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const dateInput = document.querySelector("#date");
  const timeInput = document.querySelector("#time");
  const guestsInput = document.querySelector("#guests");
  const nameError = document.querySelector("#name-error");
  const emailError = document.querySelector("#email-error");
  const dateError = document.querySelector("#date-error");
  const guestsError = document.querySelector("#guests-error");
  const bookingContent = document.querySelector("#booking-content");
  const confirmation = document.querySelector("#confirmation");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let allOk = true;

    // Namn: får inte vara tomt
    if (nameInput.value.trim() === "") {
      nameError.classList.remove("hidden");
      nameInput.classList.add("invalid");
      allOk = false;
    } else {
      nameError.classList.add("hidden");
      nameInput.classList.remove("invalid");
    }

    // E-post: måste innehålla @
    if (emailInput.value.includes("@")) {
      emailError.classList.add("hidden");
      emailInput.classList.remove("invalid");
    } else {
      emailError.classList.remove("hidden");
      emailInput.classList.add("invalid");
      allOk = false;
    }

    // Datum: får inte vara tomt
    if (dateInput.value === "") {
      dateError.classList.remove("hidden");
      dateInput.classList.add("invalid");
      allOk = false;
    } else {
      dateError.classList.add("hidden");
      dateInput.classList.remove("invalid");
    }

    // Antal personer: ett tal från 1 till 8
    const guests = Number(guestsInput.value);

    if (guests >= 1 && guests <= 8) {
      guestsError.classList.add("hidden");
      guestsInput.classList.remove("invalid");
    } else {
      guestsError.classList.remove("hidden");
      guestsInput.classList.add("invalid");
      allOk = false;
    }

    // Allt rätt: göm formuläret och visa bekräftelsen
    if (allOk) {
      confirmation.textContent =
        "Tack " +
        nameInput.value.trim() +
        "! Vi har tagit emot din bokning för " +
        guests +
        " personer den " +
        dateInput.value +
        " kl " +
        timeInput.value +
        ". Du får en bekräftelse på " +
        emailInput.value +
        ".";
      bookingContent.classList.add("hidden");
      confirmation.classList.remove("hidden");
    }
  });
}
