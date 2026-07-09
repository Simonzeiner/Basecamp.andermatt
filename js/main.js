(() => {
  const header = document.querySelector("[data-header]");
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navMenu = document.querySelector("[data-nav-menu]");
  const stickyCta = document.querySelector("[data-sticky-cta]");
  const yearTargets = document.querySelectorAll("[data-year]");
  const bookingForm = document.querySelector("[data-booking-form]");
  const formError = document.querySelector("[data-form-error]");
  const gallery = document.querySelector("[data-gallery]");
  const lightbox = document.querySelector("[data-lightbox]");
  const lightboxImage = lightbox?.querySelector("img");
  const lightboxClose = document.querySelector("[data-lightbox-close]");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  yearTargets.forEach((target) => {
    target.textContent = new Date().getFullYear();
  });

  const onScroll = () => {
    const isScrolled = window.scrollY > 20;
    header?.classList.toggle("is-scrolled", isScrolled);
    stickyCta?.classList.toggle("is-visible", window.scrollY > 640);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  navToggle?.addEventListener("click", () => {
    const isOpen = navMenu?.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });

  navMenu?.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      navMenu.classList.remove("is-open");
      navToggle?.setAttribute("aria-expanded", "false");
    }
  });

  document.querySelectorAll("[data-season-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const season = tab.getAttribute("data-season-tab");
      document.querySelectorAll("[data-season-tab]").forEach((item) => {
        const isActive = item === tab;
        item.classList.toggle("active", isActive);
        item.setAttribute("aria-selected", String(isActive));
      });
      document.querySelectorAll("[data-season-panel]").forEach((panel) => {
        const isActive = panel.getAttribute("data-season-panel") === season;
        panel.classList.toggle("active", isActive);
        panel.toggleAttribute("hidden", !isActive);
      });
    });
  });

  if (!prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -60px 0px" });

    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
  } else {
    document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
  }

  const closeLightbox = () => {
    if (!lightbox || !lightboxImage) return;
    lightbox.hidden = true;
    lightboxImage.src = "";
    lightboxImage.alt = "";
    document.body.style.overflow = "";
  };

  gallery?.addEventListener("click", (event) => {
    const button = event.target instanceof Element ? event.target.closest("button[data-full]") : null;
    if (!button || !lightbox || !lightboxImage) return;
    const source = button.getAttribute("data-full");
    const alt = button.querySelector("img")?.getAttribute("alt") || "";
    if (!source) return;
    lightboxImage.src = source;
    lightboxImage.alt = alt;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose?.focus();
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      navMenu?.classList.remove("is-open");
      navToggle?.setAttribute("aria-expanded", "false");
      closeLightbox();
    }
  });

  const formatDate = (value) => {
    if (!value) return "";
    const date = new Date(`${value}T12:00:00`);
    return new Intl.DateTimeFormat(document.documentElement.lang.startsWith("de") ? "de-CH" : "en-GB", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(date);
  };

  const copy = {
    de: {
      dateOrder: "Das Abreisedatum muss nach dem Anreisedatum liegen.",
      minimumStay: "Der Mindestaufenthalt beträgt zwei Nächte.",
      fill: "Bitte fülle alle Pflichtfelder aus.",
      privacy: "Bitte bestätige die Verwendung deiner Angaben.",
      subject: "Reservierungsanfrage Basecamp Andermatt",
      bodyIntro: "Hallo Basecamp Andermatt,\n\nich möchte folgenden Aufenthalt anfragen:",
      labels: {
        arrival: "Anreise",
        departure: "Abreise",
        guests: "Personen",
        roomType: "Übernachtung",
        name: "Name",
        email: "E-Mail",
        phone: "Telefon",
        message: "Nachricht"
      }
    },
    en: {
      dateOrder: "The departure date must be after the arrival date.",
      minimumStay: "The minimum stay is two nights.",
      fill: "Please complete all required fields.",
      privacy: "Please confirm that your details may be used for the inquiry.",
      subject: "Reservation inquiry Basecamp Andermatt",
      bodyIntro: "Hello Basecamp Andermatt,\n\nI would like to request the following stay:",
      labels: {
        arrival: "Arrival",
        departure: "Departure",
        guests: "Guests",
        roomType: "Accommodation",
        name: "Name",
        email: "Email",
        phone: "Phone",
        message: "Message"
      }
    }
  };

  if (bookingForm) {
    const arrivalInput = bookingForm.elements.namedItem("arrival");
    const departureInput = bookingForm.elements.namedItem("departure");
    const today = new Date();
    const todayValue = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0")
    ].join("-");

    if (arrivalInput instanceof HTMLInputElement) {
      arrivalInput.min = todayValue;
      arrivalInput.addEventListener("change", () => {
        if (!(departureInput instanceof HTMLInputElement) || !arrivalInput.value) return;
        const minimumDeparture = new Date(`${arrivalInput.value}T12:00:00`);
        minimumDeparture.setDate(minimumDeparture.getDate() + 2);
        const minimumDepartureValue = [
          minimumDeparture.getFullYear(),
          String(minimumDeparture.getMonth() + 1).padStart(2, "0"),
          String(minimumDeparture.getDate()).padStart(2, "0")
        ].join("-");
        if (!departureInput.value) departureInput.value = minimumDepartureValue;
      });
    }
  }

  bookingForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!bookingForm.checkValidity()) {
      if (formError) formError.textContent = copy[document.documentElement.lang.startsWith("de") ? "de" : "en"].fill;
      bookingForm.reportValidity();
      return;
    }

    const data = new FormData(bookingForm);
    const arrival = String(data.get("arrival") || "");
    const departure = String(data.get("departure") || "");
    const arrivalDate = new Date(`${arrival}T12:00:00`);
    const departureDate = new Date(`${departure}T12:00:00`);
    const locale = document.documentElement.lang.startsWith("de") ? "de" : "en";
    const text = copy[locale];

    if (departureDate <= arrivalDate) {
      if (formError) formError.textContent = text.dateOrder;
      return;
    }

    const stayLength = (departureDate - arrivalDate) / 86400000;
    if (stayLength < 2) {
      if (formError) formError.textContent = text.minimumStay;
      return;
    }

    if (!data.get("privacy")) {
      if (formError) formError.textContent = text.privacy;
      return;
    }

    if (formError) formError.textContent = "";

    const lines = [
      text.bodyIntro,
      "",
      `${text.labels.arrival}: ${formatDate(arrival)}`,
      `${text.labels.departure}: ${formatDate(departure)}`,
      `${text.labels.guests}: ${data.get("guests")}`,
      `${text.labels.roomType}: ${data.get("roomType")}`,
      "",
      `${text.labels.name}: ${data.get("name")}`,
      `${text.labels.email}: ${data.get("email")}`,
      `${text.labels.phone}: ${data.get("phone")}`,
      "",
      `${text.labels.message}:`,
      `${data.get("message") || "-"}`
    ];

    const mailto = `mailto:info@basecamp-andermatt.com?subject=${encodeURIComponent(text.subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    window.location.href = mailto;
  });
})();
