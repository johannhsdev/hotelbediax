import Swal from 'sweetalert2';
import { blurActive, releaseOverlays } from './overlayLock'; 

const baseSwal = Swal.mixin({
  // evita “devolver foco” a un nodo que ya no está
  returnFocus: false,
  // evita saltos de layout por height auto
  heightAuto: false,
  // por si tu layout tiene portales, que cuelgue de <body>
  target: document.body,
  // seguridad de foco antes de abrir
  willOpen: () => blurActive(),
  // limpia cuando se cierra (tras animación)
  didClose: () => {
    // deja que termine la animación/backdrop, luego limpia
    setTimeout(releaseOverlays, 0);
  },
  // si el nodo del swal se destruye por cualquier motivo, vuelve a limpiar
  didDestroy: () => setTimeout(releaseOverlays, 0),
});

export async function SuccessAlert(title: string, details?: string[]) {
  await baseSwal.fire({
    icon: 'success',
    title,
    html: details?.length ? `<ul style="text-align:left">${details.map(d=>`<li>${d}</li>`).join('')}</ul>` : undefined,
    confirmButtonText: 'Aceptar',
    allowEscapeKey: true,
    allowOutsideClick: true,
    // evita doble focus-trap si se abre encima de otra UI
    backdrop: true,
  });
}

export async function ErrorAlert(title: string, details?: string[]) {
  await baseSwal.fire({
    icon: 'error',
    title,
    html: details?.length ? `<ul style="text-align:left">${details.map(d=>`<li>${d}</li>`).join('')}</ul>` : undefined,
    confirmButtonText: 'Entendido',
    allowEscapeKey: true,
    allowOutsideClick: true,
  });
}

export async function DeleteAlert(htmlMsg: string) {
  return baseSwal.fire({
    icon: 'warning',
    title: '¿Estás seguro?',
    html: htmlMsg,
    showCancelButton: true,
    confirmButtonText: 'Sí, eliminar',
    cancelButtonText: 'Cancelar',
    allowEscapeKey: true,
    allowOutsideClick: true,
  });
}
