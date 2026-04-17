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

  var outcomeCards = document.querySelectorAll(".about-grid--outcomes .outcome-card");
  if (outcomeCards.length) {
    var mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    function revealAll() {
      var grid = document.querySelector(".about-grid--outcomes");
      if (grid) {
        void grid.offsetHeight;
      }
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          outcomeCards.forEach(function (el) {
            el.classList.add("is-visible");
          });
        });
      });
    }
    if (mqReduce.matches) {
      outcomeCards.forEach(function (el) {
        el.classList.add("is-visible");
      });
    } else {
      var grid = document.querySelector(".about-grid--outcomes");
      if (grid && "IntersectionObserver" in window) {
        var io = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting) return;
              revealAll();
              io.disconnect();
            });
          },
          { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
        );
        io.observe(grid);
        window.setTimeout(function () {
          var any = false;
          outcomeCards.forEach(function (el) {
            if (el.classList.contains("is-visible")) any = true;
          });
          if (!any) {
            revealAll();
            try {
              io.disconnect();
            } catch (e) {}
          }
        }, 400);
      } else {
        revealAll();
      }
    }
  }

  var form = document.getElementById("contact-form");
  var note = document.getElementById("form-note");
  if (form && note) {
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
  }
})();
