export type FilterType = "text" | "number" | "select" | "date";

export interface BaseFilter {
  key: string;
  label?: string;
  placeholder?: string;
  colSpanClass?: string;
}

export interface TextFilter extends BaseFilter {
  type: 'text';
}

export interface NumberFilter extends BaseFilter {
  type: 'number';
}

export interface SelectFilter extends BaseFilter {
  type: 'select';
  options: { label: string; value: any }[];
}

export interface DateFilter extends BaseFilter {
  type: "date";
}

export type FilterConfig =
  | TextFilter
  | NumberFilter
  | SelectFilter
  | DateFilter;