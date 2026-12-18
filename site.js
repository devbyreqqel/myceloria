(() => {
  const links = window.MYCELORIA_LINKS || {};
  const labels = {
    discord: "Discord",
    spotify: "Spotify",
    youtubeMusic: "YouTube Music",
    appleMusic: "Apple Music",
    tidal: "TIDAL",
    soundcloud: "SoundCloud"
  };
  const dialog = document.getElementById("coming-soon");
  const modalMessage = document.getElementById("modal-message");
  let opener = null;

  function safeLink(raw) {
    if (typeof raw !== "string" || !raw.trim()) return null;
    try {
      const url = new URL(raw);
      return url.protocol === "https:" ? url.href : null;
    } catch { return null; }
  }

  document.querySelectorAll("[data-platform]").forEach(button => {
    const key = button.dataset.platform;
    const url = safeLink(links[key]);
    if (url) {
      const anchor = document.createElement("a");
      anchor.className = button.className;
      anchor.href = url;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.innerHTML = button.innerHTML;
      const action = anchor.querySelector(".platform-action");
      if (action) action.textContent = "OTWÓRZ →";
      button.replaceWith(anchor);
      return;
    }
    button.addEventListener("click", () => {
      opener = button;
      const message = (labels[key] || "Link") + " — link będzie dostępny wkrótce.";
      if (dialog && typeof dialog.showModal === "function") {
        modalMessage.textContent = message;
        dialog.showModal();
      } else {
        window.alert("COMING SOON\n" + message);
      }
    });
  });
  if (dialog) {
    dialog.addEventListener("close", () => opener?.focus());
    dialog.addEventListener("click", event => {
      if (event.target === dialog) {
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
      }
    });
  }
})();
