(function () {
  var siteContacts = (window.SITE_CONFIG && window.SITE_CONFIG.contacts) || {};

  function applyContactConfig() {
    document.querySelectorAll("[data-config-link]").forEach(function (el) {
      var key = el.getAttribute("data-config-link");
      if (!key || !siteContacts[key]) return;
      el.setAttribute("href", siteContacts[key]);
    });

    if (siteContacts.phoneDisplay) {
      document.querySelectorAll("[data-config-phone-display]").forEach(function (el) {
        el.textContent = siteContacts.phoneDisplay;
      });
    }

    if (siteContacts.email) {
      document.querySelectorAll("[data-config-email-link]").forEach(function (el) {
        el.textContent = siteContacts.email;
        el.setAttribute("href", "mailto:" + siteContacts.email);
      });
    }
  }

  applyContactConfig();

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

  var servicesRoot = document.getElementById("services");
  if (servicesRoot) {
    var servicesHead = servicesRoot.querySelector(".services-head-reveal");
    var serviceRevealCards = servicesRoot.querySelectorAll(".service-reveal-card");
    var servicesStack = servicesRoot.querySelector(".stack-wrap--reveal");
    var mqServices = window.matchMedia("(prefers-reduced-motion: reduce)");

    function revealServices() {
      void servicesRoot.offsetHeight;
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          if (servicesHead) servicesHead.classList.add("is-visible");
          serviceRevealCards.forEach(function (el) {
            el.classList.add("is-visible");
          });
          if (servicesStack) servicesStack.classList.add("is-visible");
        });
      });
    }

    function revealServicesStatic() {
      if (servicesHead) servicesHead.classList.add("is-visible");
      serviceRevealCards.forEach(function (el) {
        el.classList.add("is-visible");
      });
      if (servicesStack) servicesStack.classList.add("is-visible");
    }

    if (mqServices.matches) {
      revealServicesStatic();
    } else {
      var servicesObserveTarget = servicesRoot.querySelector(".services-grid--reveal") || servicesRoot;
      if ("IntersectionObserver" in window) {
        var ioSvc = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting) return;
              revealServices();
              ioSvc.disconnect();
            });
          },
          { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
        );
        ioSvc.observe(servicesObserveTarget);
        window.setTimeout(function () {
          var anySvc = false;
          if (servicesHead && servicesHead.classList.contains("is-visible")) anySvc = true;
          serviceRevealCards.forEach(function (el) {
            if (el.classList.contains("is-visible")) anySvc = true;
          });
          if (servicesStack && servicesStack.classList.contains("is-visible")) anySvc = true;
          if (!anySvc) {
            revealServices();
            try {
              ioSvc.disconnect();
            } catch (e) {}
          }
        }, 400);
      } else {
        revealServices();
      }
    }
  }

  var teamCards = document.querySelectorAll(".team-grid--reveal .team-reveal-card");
  if (teamCards.length) {
    var mqTeam = window.matchMedia("(prefers-reduced-motion: reduce)");
    function revealTeam() {
      var wrap = document.querySelector(".team-grid--reveal");
      if (wrap) {
        void wrap.offsetHeight;
      }
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          teamCards.forEach(function (el) {
            el.classList.add("is-visible");
          });
        });
      });
    }
    if (mqTeam.matches) {
      teamCards.forEach(function (el) {
        el.classList.add("is-visible");
      });
    } else {
      var teamWrap = document.querySelector(".team-grid--reveal");
      if (teamWrap && "IntersectionObserver" in window) {
        var ioTeam = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting) return;
              revealTeam();
              ioTeam.disconnect();
            });
          },
          { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
        );
        ioTeam.observe(teamWrap);
        window.setTimeout(function () {
          var anyTeam = false;
          teamCards.forEach(function (el) {
            if (el.classList.contains("is-visible")) anyTeam = true;
          });
          if (!anyTeam) {
            revealTeam();
            try {
              ioTeam.disconnect();
            } catch (e) {}
          }
        }, 400);
      } else {
        revealTeam();
      }
    }
  }

  var clientsRoot = document.getElementById("clients");
  if (clientsRoot) {
    var clientsHead = clientsRoot.querySelector(".clients-head-reveal");
    var audienceCards = clientsRoot.querySelectorAll(".audience-reveal-card");
    var mqClients = window.matchMedia("(prefers-reduced-motion: reduce)");

    function revealClients() {
      void clientsRoot.offsetHeight;
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          if (clientsHead) clientsHead.classList.add("is-visible");
          audienceCards.forEach(function (el) {
            el.classList.add("is-visible");
          });
        });
      });
    }

    function revealClientsStatic() {
      if (clientsHead) clientsHead.classList.add("is-visible");
      audienceCards.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }

    if (mqClients.matches) {
      revealClientsStatic();
    } else {
      var clientsObserveTarget =
        clientsRoot.querySelector(".audience-grid--reveal") || clientsRoot;
      if ("IntersectionObserver" in window) {
        var ioClients = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting) return;
              revealClients();
              ioClients.disconnect();
            });
          },
          { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0.07 }
        );
        ioClients.observe(clientsObserveTarget);
        window.setTimeout(function () {
          var anyClients = false;
          if (clientsHead && clientsHead.classList.contains("is-visible")) anyClients = true;
          audienceCards.forEach(function (el) {
            if (el.classList.contains("is-visible")) anyClients = true;
          });
          if (!anyClients) {
            revealClients();
            try {
              ioClients.disconnect();
            } catch (e) {}
          }
        }, 400);
      } else {
        revealClients();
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

      var targetEmail = siteContacts.email || "hello@metanoia-soft.example";
      var mailto =
        "mailto:" + targetEmail +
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
