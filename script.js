// Show the selected storage option in a message below the dropdown.
const storageOptions = document.querySelectorAll(".storage-option");
const storageMessage = document.getElementById("storageMessage");

storageOptions.forEach(function (option) {
  option.addEventListener("click", function (event) {
    event.preventDefault();

    const selectedStorage = this.getAttribute("data-storage");
    storageMessage.textContent = "You selected " + selectedStorage + " storage.";
  });
});

// Demonstration contact form validation.
// This form does not send information to a server.
const contactForm = document.getElementById("contactForm");
const formAlert = document.getElementById("formAlert");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (contactForm.checkValidity()) {
    formAlert.classList.remove("d-none");
    contactForm.reset();
  } else {
    contactForm.reportValidity();
  }
});

// Close the mobile navigation after clicking one of its section links.
const navLinks = document.querySelectorAll("#mainNavbar .nav-link:not(.dropdown-toggle)");
const navbarCollapse = document.getElementById("mainNavbar");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    if (navbarCollapse.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
    }
  });
});
