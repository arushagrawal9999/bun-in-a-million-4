document.addEventListener("DOMContentLoaded", () => {
  const bookingForm = document.getElementById("booking-form");
  const dateInput = document.getElementById("booking-date");

  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const statusBox = document.getElementById("booking-status");
      const name = bookingForm.querySelector("[name='name']").value.trim();
      const guests = bookingForm.querySelector("[name='guests']").value;
      const date = bookingForm.querySelector("[name='date']").value;
      const time = bookingForm.querySelector("[name='time']").value;

      statusBox.textContent = `Table reserved for ${name} (${guests} guests) on ${date} at ${time}. See you at 303, Mall Rd, South Civil Lines!`;
      statusBox.classList.add("is-visible");
      bookingForm.reset();
      if (dateInput) dateInput.value = new Date().toISOString().split("T")[0];
    });
  }

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const statusBox = document.getElementById("contact-status");
      const name = contactForm.querySelector("[name='name']").value.trim();
      statusBox.textContent = `Thanks ${name}! Your note has been received by our Civil Lines team. We will get back to you shortly.`;
      statusBox.classList.add("is-visible");
      contactForm.reset();
    });
  }
});
