
document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll("a[data-link]");
  const content = document.getElementById("spa-content");

  links.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const page = e.target.getAttribute("href");
      fetch(page)
        .then(res => res.text())
        .then(data => {
          const parser = new DOMParser();
          const doc = parser.parseFromString(data, "text/html");
          const mainContent = doc.querySelector("main");
          if (mainContent && content) {
            content.innerHTML = mainContent.innerHTML;
          }
        });
    });
  });

  // Form validation
  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", function (e) {
      const inputs = form.querySelectorAll("input[required]");
      let valid = true;
      inputs.forEach(input => {
        if (!input.value.trim()) {
          valid = false;
          input.classList.add("is-invalid");
          const error = document.createElement("div");
          error.className = "error-message";
          error.textContent = "Este campo é obrigatório.";
          if (!input.nextElementSibling || !input.nextElementSibling.classList.contains("error-message")) {
            input.parentNode.insertBefore(error, input.nextSibling);
          }
        } else {
          input.classList.remove("is-invalid");
          if (input.nextElementSibling && input.nextElementSibling.classList.contains("error-message")) {
            input.nextElementSibling.remove();
          }
        }
      });
      if (!valid) {
        e.preventDefault();
      }
    });
  }
});
