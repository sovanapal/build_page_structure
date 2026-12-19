
// ===================================
// 1. Dark and Light Mode
// ===================================

const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const currentTheme =
      document.documentElement.getAttribute("data-theme");

    const newTheme =
      currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", newTheme);

    themeToggle.textContent =
      newTheme === "dark" ? "Light mode" : "Dark mode";

    themeToggle.setAttribute(
      "aria-pressed",
      newTheme === "dark" ? "true" : "false"
    );
  });
}

// ===================================
// 2. Contact Form Validation
// ===================================

const contactForm = document.querySelector("#contact form");

if (contactForm) {
  const nameInput = contactForm.querySelector("#name");
  const emailInput = contactForm.querySelector("#email");
  const messageInput = contactForm.querySelector("#message");

  const emailError = document.getElementById("email-error");
  const formStatus = document.getElementById("form-status");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;

    // Clear previous errors
    emailInput.classList.remove("invalid");
    emailInput.removeAttribute("aria-invalid");

    if (emailError) {
      emailError.textContent = "";
    }

    if (formStatus) {
      formStatus.textContent = "";
    }

    // Check name
    if (!nameInput.value.trim()) {
      isValid = false;
      nameInput.focus();
    }

    // Check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailInput.value.trim())) {
      isValid = false;

      emailInput.classList.add("invalid");
      emailInput.setAttribute("aria-invalid", "true");

      if (emailError) {
        emailError.textContent =
          "Please enter a valid email address.";
      }

      emailInput.focus();
    }

    // Check message
    if (!messageInput.value.trim()) {
      isValid = false;
      messageInput.focus();
    }

    // Show result
    if (isValid) {
      if (formStatus) {
        formStatus.textContent =
          "Thank you! Your form has been validated successfully.";
      }

      contactForm.reset();
    } else {
      if (formStatus) {
        formStatus.textContent =
          "Please complete all fields correctly.";
      }
    }
  });

  // Clear email error while typing
  emailInput.addEventListener("input", () => {
    emailInput.classList.remove("invalid");
    emailInput.removeAttribute("aria-invalid");

    if (emailError) {
      emailError.textContent = "";
    }
  });
}

// ===================================
// 3. Back to Top Button
// ===================================

const backToTop = document.getElementById("back-to-top");

if (backToTop) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// ===================================
// 4. Current Year in Footer
// ===================================

const footer = document.querySelector("footer");

if (footer) {
  const year = new Date().getFullYear();
  footer.innerHTML = footer.innerHTML.replace(
    "2026",
    year
  );
}
