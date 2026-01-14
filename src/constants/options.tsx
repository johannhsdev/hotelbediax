export const destinationTypeOptionsConst = [
  { label: "Ciudad", value: "CITY" },
  { label: "Playa", value: "BEACH" },
  { label: "Montaña", value: "MOUNTAIN" },
  { label: "Isla", value: "ISLAND" },
  { label: "Campo / Rural", value: "COUNTRYSIDE" },
  { label: "Desierto", value: "DESERT" },
  { label: "Lago", value: "LAKE" },
  { label: "Centro de esquí", value: "SKI" },
] as const;

export const countryCodeOptionsConst = [
  { label: "Venezuela", value: "VE" },
  { label: "Colombia", value: "CO" },
  { label: "México", value: "MX" },
  { label: "Argentina", value: "AR" },
  { label: "Chile", value: "CL" },
  { label: "Perú", value: "PE" },
  { label: "Ecuador", value: "EC" },
  { label: "Bolivia", value: "BO" },
  { label: "Paraguay", value: "PY" },
  { label: "Uruguay", value: "UY" },
  { label: "Brasil", value: "BR" },
  { label: "Panamá", value: "PA" },
  { label: "Costa Rica", value: "CR" },
  { label: "Guatemala", value: "GT" },
  { label: "El Salvador", value: "SV" },
  { label: "Honduras", value: "HN" },
  { label: "Nicaragua", value: "NI" },
  { label: "República Dominicana", value: "DO" },
  { label: "Cuba", value: "CU" },
  { label: "Estados Unidos", value: "US" },
  { label: "Canadá", value: "CA" },
  { label: "España", value: "ES" },
] as const;


export type CountryCodeType = typeof countryCodeOptionsConst[number]["value"];
export type DestionationType = typeof destinationTypeOptionsConst[number]["value"];

export const countryCodeOptions = [...countryCodeOptionsConst];
export const destinationTypeOptions = [...destinationTypeOptionsConst];