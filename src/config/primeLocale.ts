import PrimeReact, { addLocale } from "primereact/api";

export const setupPrimeLocaleES = () => {
  addLocale("es", {
    firstDayOfWeek: 1,
    dayNames: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
    dayNamesShort: ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"],
    dayNamesMin: ["D", "L", "M", "X", "J", "V", "S"],
    monthNames: [
      "enero", "febrero", "marzo", "abril", "mayo", "junio",
      "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
    ],
    monthNamesShort: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
    today: "Hoy",
    clear: "Limpiar",

    // ✅ útil para Dropdown/AutoComplete/MultiSelect/etc.
    emptyMessage: "No hay opciones disponibles",
    emptyFilterMessage: "No se encontraron resultados",
    accept: "Aceptar",
    reject: "Cancelar",
  });

  PrimeReact.locale = "es";
};
