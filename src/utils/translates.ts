import type { CountryCodeType, DestionationType } from "../constants/options";

export const countryCodeLang: Record<CountryCodeType, string> = {
  VE: "Venezuela",
  CO: "Colombia",
  MX: "México",
  AR: "Argentina",
  CL: "Chile",
  PE: "Perú",
  EC: "Ecuador",
  BO: "Bolivia",
  PY: "Paraguay",
  UY: "Uruguay",
  BR: "Brasil",
  PA: "Panamá",
  CR: "Costa Rica",
  GT: "Guatemala",
  SV: "El Salvador",
  HN: "Honduras",
  NI: "Nicaragua",
  DO: "República Dominicana",
  CU: "Cuba",
  US: "Estados Unidos",
  CA: "Canadá",
  ES: "España",
};

export const destionationTypeLang: Record<DestionationType, string> = {
  CITY: "Ciudad",
  BEACH: "Playa",
  MOUNTAIN: "Montaña",
  ISLAND: "Isla",
  COUNTRYSIDE: "Campo",
  DESERT: "Desierto",
  LAKE: "Lago",
  SKI: "Ski",
};
