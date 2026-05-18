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

  var casesRoot = document.getElementById("cases");
  var caseModal = document.getElementById("case-modal");
  if (casesRoot && caseModal) {
    var CASES_PREVIEW_COUNT = 4;
    var caseExamplesBase = window.CASE_EXAMPLES_BASE || {};
    var caseDetails = {};
    var calendlyHref = siteContacts.calendlyUrl || "#contact";
    var calendlyLink = { label: "Book a 30 min intro call", href: calendlyHref };
    Object.keys(caseExamplesBase).forEach(function (key) {
      var b = caseExamplesBase[key];
      caseDetails[key] = {
        image: b.image,
        description: b.description,
        highlights: (b.highlights || []).slice(),
        links: (b.links || []).concat([calendlyLink])
      };
    });

    var caseCards = casesRoot.querySelectorAll(".case-card");
    var casesToggle = casesRoot.querySelector("[data-cases-toggle]");
    var casesToggleLabel = casesToggle ? casesToggle.querySelector(".cases-toggle__label") : null;
    var casesControls = casesRoot.querySelector(".cases-controls");
    var caseMeta = document.getElementById("case-modal-meta");
    var caseTitle = document.getElementById("case-modal-title");
    var caseText = document.getElementById("case-modal-text");
    var caseLong = document.getElementById("case-modal-long");
    var caseHighlights = document.getElementById("case-modal-highlights");
    var caseNotes = document.getElementById("case-modal-notes");
    var caseImage = document.getElementById("case-modal-image");
    var caseLinks = document.getElementById("case-modal-links");
    var caseTags = document.getElementById("case-modal-tags");
    var caseDialog = caseModal.querySelector(".case-modal__dialog");
    var lastFocused = null;

    function openCaseModal(card) {
      var caseKey = card.getAttribute("data-case-key");
      var extra = caseDetails[caseKey] || {};
      var metaEl = card.querySelector(".case-meta");
      var titleEl = card.querySelector("h3");
      var textEl = card.querySelector(".case-body p:not(.case-meta)");
      var tagsEls = card.querySelectorAll(".case-tags span");

      caseMeta.textContent = metaEl ? metaEl.textContent.trim() : "";
      caseTitle.textContent = titleEl ? titleEl.textContent.trim() : "";
      var teaser = textEl ? textEl.textContent.trim() : "";
      var mainDesc = (extra.description || "").trim();
      var fallbackLong = (extra.longDescription || "").trim();

      if (mainDesc) {
        caseText.textContent = "";
        caseText.style.display = "none";
        caseLong.textContent = mainDesc;
      } else {
        caseText.textContent = teaser;
        caseText.style.display = teaser ? "" : "none";
        caseLong.textContent =
          fallbackLong ||
          "Placeholder long description: business context, delivery process, and measurable outcomes for this project.";
      }
      caseLong.style.display = caseLong.textContent ? "" : "none";

      if (caseHighlights) {
        caseHighlights.innerHTML = "";
        caseHighlights.hidden = true;
        if (extra.highlights && extra.highlights.length) {
          var hlTitle = document.createElement("h4");
          hlTitle.className = "case-modal__highlights-title";
          hlTitle.textContent = "Highlights";
          var hlList = document.createElement("ul");
          hlList.className = "case-modal__highlights-list";
          extra.highlights.forEach(function (line) {
            var li = document.createElement("li");
            li.textContent = line;
            hlList.appendChild(li);
          });
          caseHighlights.appendChild(hlTitle);
          caseHighlights.appendChild(hlList);
          caseHighlights.hidden = false;
        }
      }

      if (caseNotes) {
        var noteText = (extra.notes || "").trim();
        caseNotes.textContent = noteText;
        caseNotes.hidden = !noteText;
      }
      caseImage.setAttribute("src", extra.image || "../org/staff_photos/vitalik.jpg");
      caseImage.setAttribute("alt", (caseTitle.textContent || "Case") + " preview");
      caseImage.onerror = function () {
        caseImage.onerror = null;
        caseImage.setAttribute("src", "../org/staff_photos/vitalik.jpg");
      };

      caseLinks.innerHTML = "";
      var links = extra.links || [];
      links.forEach(function (item) {
        var link = document.createElement("a");
        link.textContent = item.label;
        link.setAttribute("href", item.href || "#contact");
        if (/^https?:\/\//.test(item.href || "")) {
          link.setAttribute("target", "_blank");
          link.setAttribute("rel", "noopener noreferrer");
        }
        caseLinks.appendChild(link);
      });

      caseTags.innerHTML = "";
      tagsEls.forEach(function (tagEl) {
        var chip = document.createElement("span");
        chip.textContent = tagEl.textContent.trim();
        caseTags.appendChild(chip);
      });

      lastFocused = document.activeElement;
      caseModal.classList.add("is-open");
      caseModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("case-modal-open");
      caseDialog.focus();
    }

    function closeCaseModal() {
      caseModal.classList.remove("is-open");
      caseModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("case-modal-open");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      if (!caseModal.classList.contains("is-open")) return;
      event.preventDefault();
      closeCaseModal();
    });

    caseCards.forEach(function (card) {
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-haspopup", "dialog");
      card.addEventListener("click", function () {
        openCaseModal(card);
      });
      card.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openCaseModal(card);
        }
      });
    });

    caseModal.querySelectorAll("[data-case-close]").forEach(function (el) {
      el.addEventListener("click", closeCaseModal);
    });

    if (caseCards.length > CASES_PREVIEW_COUNT && casesToggle) {
      var expandedCases = false;

      function renderCasesList() {
        caseCards.forEach(function (card, index) {
          var hideCard = !expandedCases && index >= CASES_PREVIEW_COUNT;
          card.classList.toggle("is-hidden", hideCard);
        });
        casesRoot.classList.toggle("cases-expanded", expandedCases);
        if (casesToggleLabel) {
          casesToggleLabel.textContent = expandedCases
            ? "Show fewer case studies"
            : "View all case studies";
        }
      }

      casesToggle.addEventListener("click", function () {
        expandedCases = !expandedCases;
        renderCasesList();
        if (!expandedCases) {
          casesRoot.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });

      renderCasesList();
    } else if (casesControls) {
      casesControls.style.display = "none";
    }

  }

  var form = document.getElementById("contact-form");
  var formNote = document.getElementById("form-note");
  if (form && formNote) {
    var isFileProtocol = window.location.protocol === "file:";

    if (isFileProtocol) {
      formNote.textContent =
        "The contact form does not work when index.html is opened as a file. Run a local server, then open http://localhost:8080";
      formNote.className = "form-note is-error";
    }

    var params = new URLSearchParams(window.location.search);
    if (params.get("form") === "sent") {
      formNote.textContent = "Thanks! Your request has been sent.";
      formNote.className = "form-note is-success";
      if (window.history && window.history.replaceState) {
        params.delete("form");
        var query = params.toString();
        var cleanUrl = window.location.pathname + (query ? "?" + query : "") + window.location.hash;
        window.history.replaceState({}, document.title, cleanUrl);
      }
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (isFileProtocol) {
        return;
      }

      var submitBtn = form.querySelector(".form-submit");
      var defaultLabel = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending…";
      }
      formNote.textContent = "";
      formNote.className = "form-note";

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: new FormData(form),
      })
        .then(function (response) {
          return response.json();
        })
        .then(function (data) {
          if (data && data.success) {
            window.location.href = "thankyou.html";
            return;
          }
          throw new Error((data && data.message) || "Submission failed");
        })
        .catch(function (err) {
          var detail = err && err.message ? " " + err.message : "";
          formNote.textContent =
            "Could not send your request." + detail + " Please try again or email us directly.";
          formNote.className = "form-note is-error";
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = defaultLabel;
          }
        });
    });
  }

})();
