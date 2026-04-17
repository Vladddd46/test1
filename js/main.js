(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var form = document.getElementById("contact-form");
  var note = document.getElementById("form-note");
  if (!form || !note) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    note.textContent = "";
    note.className = "form-note";

    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var company = form.company.value.trim();
    var message = form.message.value.trim();

    if (!name || !email || !message) {
      note.textContent = "Please fill in name, email, and project details.";
      note.classList.add("is-error");
      return;
    }

    var subject = "Project inquiry — " + name;
    var bodyLines = [
      "Name: " + name,
      "Email: " + email,
      "Company: " + (company || "-"),
      "",
      "Project details:",
      message
    ];

    var mailto =
      "mailto:hello@metanoia-soft.example" +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(bodyLines.join("\n"));

    window.location.href = mailto;
    note.textContent = "Draft prepared in your email client. We will reply soon.";
    note.classList.add("is-success");
    form.reset();
  });
})();
