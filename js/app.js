document.addEventListener("DOMContentLoaded", () => {
  const shareBtn = document.getElementById("shareBtn");
  const shareStatus = document.getElementById("shareStatus");

  if (shareBtn && shareStatus) {
    shareBtn.addEventListener("click", async () => {
      const shareData = {
        title: document.title,
        text: "Pogledaj ponudu u Kuro Sushi Baru — sveže sushi rolnice i dostava sushija!",
        url: window.location.href
      };

      try {
        if (navigator.share) {
          await navigator.share(shareData);
          shareStatus.textContent = "Link je uspešno podeljen.";
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(window.location.href);
          shareStatus.textContent = "Link stranice je kopiran u clipboard za deljenje na društvenim mrežama.";
        } else {
          shareStatus.textContent = "Kopiraj URL iz adresne trake za deljenje: " + window.location.href;
        }
      } catch {
        shareStatus.textContent = "Deljenje je otkazano ili nije podržano u pregledaču.";
      }
    });
  }
});