type CountryCodeType = 'VE' | 'CO' | 'MX' | 'AR' | 'CL' | 'PE' | 'EC' | 'BO' | 'PY' | 'UY' | 'BR' | 'PA' | 'CR' | 'GT' | 'SV' | 'HN' | 'NI' | 'DO' | 'CU' | 'US' | 'CA' | 'ES';
type DestionationType = 'CITY' | 'BEACH' | 'MOUNTAIN' | 'ISLAND' | 'COUNTRYSIDE' | 'DESERT' | 'LAKE' | 'SKI';

export interface IDestionation {
    id: number;
    name: string;
    description: string;
    country_code: CountryCodeType;
    type: DestionationType;
}