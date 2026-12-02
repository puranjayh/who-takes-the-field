// Full-screen viewer for the archival scans, plus arrow-key paging between cases.
(function () {
  var dialog = document.querySelector("dialog.viewer");
  if (dialog) {
    var stage = dialog.querySelector(".viewer-stage");
    var img = stage.querySelector("img");
    var title = dialog.querySelector(".viewer-title");

    document.querySelectorAll("[data-view]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        img.src = btn.getAttribute("data-view");
        img.alt = btn.querySelector("img").alt;
        title.textContent = btn.getAttribute("data-title") || "";
        stage.classList.remove("zoomed");
        dialog.showModal();
      });
    });

    img.addEventListener("click", function () {
      stage.classList.toggle("zoomed");
    });
    dialog.querySelector(".viewer-close").addEventListener("click", function () {
      dialog.close();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (dialog && dialog.open) return;
    if (e.target.closest("input, textarea")) return;
    var rel = e.key === "ArrowLeft" ? "prev" : e.key === "ArrowRight" ? "next" : null;
    var link = rel && document.querySelector('a[rel="' + rel + '"]');
    if (link) window.location.href = link.href;
  });
})();
