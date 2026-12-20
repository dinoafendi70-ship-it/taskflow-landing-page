// 1. Mobile Hamburger Menu Toggle
const hamburgerBtn = document.getElementById("hamburgerBtn");
const navLinks = document.getElementById("navLinks");

hamburgerBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// 2. Monthly / Yearly Pricing Toggle
const billingSwitch = document.getElementById("billingSwitch");
const amounts = document.querySelectorAll(".amount");

billingSwitch.addEventListener("change", () => {
  const isYearly = billingSwitch.checked;
  amounts.forEach((amount) => {
    amount.textContent = isYearly
      ? amount.dataset.yearly
      : amount.dataset.monthly;
  });
});

// 3. Interactive FAQ Accordion
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const questionBtn = item.querySelector(".faq-question");
  questionBtn.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");
    faqItems.forEach((el) => {
      el.classList.remove("open");
      el.querySelector("span").textContent = "+";
    });
    if (!isOpen) {
      item.classList.add("open");
      questionBtn.querySelector("span").textContent = "−";
    }
  });
});