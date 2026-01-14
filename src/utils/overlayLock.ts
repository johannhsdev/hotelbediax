// utils/overlayLock.ts
export const blurActive = () => {
  const el = document.activeElement as HTMLElement | null;
  if (el && typeof el.blur === "function") {
    el.blur();
  }
};

export const releaseOverlays = () => {
  // Quita aria-hidden del root si quedó pegado
  const root = document.getElementById("root");
  if (root?.getAttribute("aria-hidden")) {
    root.removeAttribute("aria-hidden");
    root.removeAttribute("data-previous-aria-hidden");
  }

  // Limpia clases y estilos que bloquean scroll/overlays
  document.body.classList.remove(
    "swal2-shown",
    "swal2-iosfix",
    "p-overflow-hidden"
  );
  document.body.style.overflow = "";
  document.body.style.paddingRight = "";
  // Si quedaron nodos de swal ocultos, elimínalos
  document.querySelectorAll(".swal2-container").forEach((n) => {
    const el = n as HTMLElement;
    const hidden =
      el.classList.contains("swal2-backdrop-hide") ||
      el.style.display === "none";
    if (hidden) el.remove();
  });

  // Por si algún sibling quedó con aria-hidden (edge)
  document
    .querySelectorAll<HTMLElement>("[aria-hidden][data-previous-aria-hidden]")
    .forEach((el) => {
      el.removeAttribute("aria-hidden");
      el.removeAttribute("data-previous-aria-hidden");
    });

  if (root && typeof root.focus === "function") {
    root.focus();
  } else if (document.body && typeof document.body.focus === "function") {
    document.body.focus();
  }
};
