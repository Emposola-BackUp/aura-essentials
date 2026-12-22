// Aura Essentials — sample concept interactions
(function () {
  "use strict";

  // Scroll reveals
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  // Service card links preselect the matching option in the booking form
  var select = document.getElementById("serviceSelect");
  document.querySelectorAll("[data-service]").forEach(function (link) {
    link.addEventListener("click", function () {
      var wanted = link.getAttribute("data-service");
      if (!select) return;
      for (var i = 0; i < select.options.length; i++) {
        if (select.options[i].text === wanted) {
          select.selectedIndex = i;
          break;
        }
      }
    });
  });

  // Concept form: does not send anywhere; shows the concept confirmation
  var form = document.getElementById("requestForm");
  var success = document.getElementById("formSuccess");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (success) {
        success.hidden = false;
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }
})();
