
// BarangayConnect Showcase Interactions

document.addEventListener("DOMContentLoaded", function () {
  // Smooth scrolling for navigation links
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const targetId = this.getAttribute("href");
      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // Reveal sections as the visitor scrolls
  const sections = document.querySelectorAll("section");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  // Update footer year automatically
  const footer = document.querySelector("footer");

  if (footer) {
    const year = new Date().getFullYear();
    const yearText = document.createElement("small");
    yearText.textContent = "© " + year + " BarangayConnect Project Showcase";
    footer.appendChild(yearText);
  }
});
