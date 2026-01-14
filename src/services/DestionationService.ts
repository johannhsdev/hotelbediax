import api from "../api/api";
import type { IDestionation } from "../interfaces/IDestionation";
import type { DestionationsResponse } from "../interfaces/DestionationsResponse";

export type DestionationQuery = {
    page?: number;
    per_page?: number;

    //filters key
    d_name?: string;
    d_description?: string;
    d_country_code?: string;
    d_type?: string;
};

const cleanParams = (params: DestionationQuery): Record<string, string | number> => {
  return Object.fromEntries(
    Object.entries(params)
      .filter(([, v]) => v !== undefined && v !== null && v !== "")
      .map(([k, v]) => [k, typeof v === "string" ? v.trim() : v])
      .filter(([, v]) => v !== "")
  ) as Record<string, string | number>;
};

//Listado de Servicios
export const DestionationList = async (query?: DestionationQuery) => {
    const params = query ? cleanParams(query) : undefined;
    const res = await api.get<DestionationsResponse>('destionations', { params });
    return res.data;
}

//Registrar Servicios
export const CreateDestionation = async (destionation: Omit<IDestionation, 'id'>): Promise<IDestionation> => {
    const response = await api.post<{destionation: IDestionation}>('destionations', destionation);
    return response.data.destionation;
}

//Actualizar Servicio
export const UpdateDestionation = async (id: string, destionation: Omit<IDestionation, 'id'>): Promise<IDestionation> => {
    const response = await api.put<{destionation: IDestionation}>(`destionations/${id}`, destionation);
    return response.data.destionation;
}

//Eliminar Servicio
export const DeletedDestionation = async (id: string): Promise<void> => {
    const response = await api.delete(`destionations/${id}`);
    return response.data;
}