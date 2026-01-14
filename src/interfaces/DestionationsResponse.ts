import type { IDestionation } from "./IDestionation";
import type { PaginatedResponse } from "./IPaginated";

export type DestionationsResponse = PaginatedResponse<{
  destionations: IDestionation[];
}>;