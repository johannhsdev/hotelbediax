import type { InputStyleType } from "primereact/api";

export const primeReactConfig = {
  pt: {
    // ...otros presets globales
  },
  locale: "es",
  ripple: true,
  unstyled: false, // <--- Cambia esto a true
  inputStyle: "outlined" as InputStyleType,
};
