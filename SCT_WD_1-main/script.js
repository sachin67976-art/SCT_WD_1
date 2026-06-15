// Navigation, scroll effects, counters, and contact form validation.
const header = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const links = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");
const revealElements = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll(".counter");
const contactForm = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 40);
}

function closeMobileMenu() {
  menuToggle.classList.remove("open");
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

links.forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMobileMenu();
  }
});

window.addEventListener("scroll", updateHeader);
updateHeader();

// Active menu item highlighting based on the visible section.
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      links.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  {
    rootMargin: "-35% 0px -55% 0px",
    threshold: 0,
  }
);

sections.forEach((section) => sectionObserver.observe(section));

// Scroll reveal animation for cards, headings, and form areas.
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.14,
  }
);

revealElements.forEach((element) => revealObserver.observe(element));

function formatCounterValue(value) {
  return value >= 1000 ? `${Math.floor(value / 1000)}k+` : `${value}+`;
}

function animateCounter(counter) {
  const target = Number(counter.dataset.target);
  const duration = 1500;
  const startTime = performance.now();

  function updateCounter(currentTime) {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    const currentValue = Math.floor(target * easedProgress);

    counter.textContent = formatCounterValue(currentValue);

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      counter.textContent = formatCounterValue(target);
    }
  }

  requestAnimationFrame(updateCounter);
}

// Counters start only when the statistics band enters the viewport.
const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      animateCounter(entry.target);
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.6,
  }
);

counters.forEach((counter) => counterObserver.observe(counter));

function showError(input, message) {
  const group = input.closest(".form-group");
  const error = group.querySelector(".error-message");

  group.classList.add("invalid");
  error.textContent = message;
}

function clearError(input) {
  const group = input.closest(".form-group");
  const error = group.querySelector(".error-message");

  group.classList.remove("invalid");
  error.textContent = "";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = contactForm.elements.name;
  const email = contactForm.elements.email;
  const message = contactForm.elements.message;
  let isValid = true;

  successMessage.textContent = "";

  if (name.value.trim().length < 2) {
    showError(name, "Please enter your name.");
    isValid = false;
  } else {
    clearError(name);
  }

  if (!isValidEmail(email.value.trim())) {
    showError(email, "Please enter a valid email address.");
    isValid = false;
  } else {
    clearError(email);
  }

  if (message.value.trim().length < 10) {
    showError(message, "Please write a message of at least 10 characters.");
    isValid = false;
  } else {
    clearError(message);
  }

  if (!isValid) return;

  contactForm.reset();
  successMessage.textContent = "Thank you! Your travel request has been received.";
});

contactForm.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("input", () => clearError(field));
});
