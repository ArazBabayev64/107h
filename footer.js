document.addEventListener("DOMContentLoaded", () => {
  // Əgər səhifədə artıq .foot varsa, təkrar əlavə etmə
  if (document.querySelector(".foot")) return;

  const isHome = /(?:^|\/)(?:index\.html)?$/.test(location.pathname);

  const f = document.createElement("footer");
  f.className = "foot";
  f.textContent = "Hazırlayan: Araz Babayev (Avtovağzal st.)";

  Object.assign(f.style, {
    maxWidth: "700px",
    width: "100%",
    margin: isHome ? "16px auto 0" : "auto auto 0",
    padding: "16px 16px calc(24px + env(safe-area-inset-bottom, 0px))",
    color: "var(--soft, #94a3b8)",
    fontSize: "0.84em",
    display: "flex",
    justifyContent: "space-between",
    gap: "8px",
    flexWrap: "wrap",
    boxSizing: "border-box"
  });

  document.body.appendChild(f);
});
