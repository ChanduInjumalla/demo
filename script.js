// Mobile navigation toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// Interactive delivery phase tabs
const phaseData = {
  discover: {
    title: "Architecture & Product Scoping",
    desc: "We align on business goals, map user flows, and define a clear technical roadmap before writing a single line of production code.",
    items: [
      "Technical feasibility & stack selection",
      "Interactive wireframes & UI system",
      "Sprint plan with weekly deliverables"
    ],
    deliverable: "Product Blueprint & Interactive Prototype",
    timeline: "Typical duration: 1–2 weeks"
  },
  build: {
    title: "Agile Full-Stack Engineering",
    desc: "Our engineers build in short, testable increments with automated CI checks, code reviews, and live staging previews.",
    items: [
      "Clean, modular frontend & API services",
      "Automated unit & integration testing",
      "Weekly demo builds on staging"
    ],
    deliverable: "Production-Ready Application & Test Suite",
    timeline: "Typical duration: 3–6 weeks"
  },
  launch: {
    title: "Deployment, Monitoring & Growth",
    desc: "We handle zero-downtime cloud deployments, observability dashboards, and smooth handoff to your team.",
    items: [
      "Cloud infrastructure & SSL setup",
      "Real-time error tracking & uptime alerts",
      "Complete documentation & team training"
    ],
    deliverable: "Live Production System & Runbook",
    timeline: "Ongoing support & SLA"
  }
};

const tabButtons = document.querySelectorAll(".tab-btn");
const tabTitle = document.getElementById("tab-title");
const tabDesc = document.getElementById("tab-desc");
const tabList = document.getElementById("tab-list");
const tabDeliverable = document.getElementById("tab-deliverable");
const tabTimeline = document.getElementById("tab-timeline");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.tab;
    const data = phaseData[key];
    if (!data) return;

    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    if (tabTitle) tabTitle.textContent = data.title;
    if (tabDesc) tabDesc.textContent = data.desc;
    if (tabDeliverable) tabDeliverable.textContent = data.deliverable;
    if (tabTimeline) tabTimeline.textContent = data.timeline;
    if (tabList) {
      tabList.innerHTML = data.items.map((item) => `<li>${item}</li>`).join("");
    }
  });
});

// Newsletter form feedback
const newsletterForm = document.getElementById("newsletter-form");
const newsletterEmail = document.getElementById("newsletter-email");
const newsletterMsg = document.getElementById("newsletter-msg");

if (newsletterForm && newsletterEmail && newsletterMsg) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = newsletterEmail.value.trim();
    if (!email) return;
    newsletterMsg.textContent = `Thanks! ${email} is subscribed to NovaCraft updates.`;
    newsletterMsg.classList.remove("hidden");
    newsletterEmail.value = "";
  });
}

// Project inquiry form feedback
const quoteForm = document.getElementById("quote-form");
const quoteName = document.getElementById("quote-name");
const quoteScope = document.getElementById("quote-scope");
const quoteStatus = document.getElementById("quote-status");

if (quoteForm && quoteName && quoteScope && quoteStatus) {
  quoteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = quoteName.value.trim();
    const scope = quoteScope.value;
    quoteStatus.textContent = `Thanks, ${name}! Your ${scope} inquiry has been received. We'll reply within 1 business day.`;
    quoteStatus.classList.remove("hidden");
    quoteForm.reset();
  });
}
