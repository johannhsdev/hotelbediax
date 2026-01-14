// components/Filters/FilterBar.tsx
import { useState } from "react";
import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { Dropdown } from "primereact/dropdown";
import { Button } from "primereact/button";
import { Calendar } from "primereact/calendar";
import type { FilterConfig } from "./types";
import { formatDateToMySQL } from "../../utils/dateFormat";


interface FilterBarProps {
    filters: FilterConfig[];

    outerClassName?: string;
    cardClassName?: string;
    bodyClassName?: string;
    gridClassName?: string;

    submitButton?: {
        label?: string;
        className?: string;

        // ✅ Wrapper del botón buscar (col-span responsive)
        wrapperClassName?: string; // ej: "col-span-1 md:col-span-2 lg:col-span-2"
        icon?: string;
    };

    clearButton?: {
        label?: string;
        className?: string;

        // ✅ Wrapper del botón limpiar (opcional si lo separas)
        wrapperClassName?: string;
        icon?: string;
    };

    buttonsWrapperClassName?: string;

    onSubmit: (params: Record<string, any>) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  outerClassName = "w-full mx-auto",
  cardClassName = "overflow-hidden shadow-sm",
  bodyClassName = "p-6 bg-gradient-to-t rounded-lg from-slate-200/95 to-slate-100 max-w-full",
  gridClassName = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",
  submitButton,
  clearButton,
  buttonsWrapperClassName = "col-span-1 md:col-span-2 lg:col-span-4 flex gap-2",
  onSubmit,
}) => {
  const [values, setValues] = useState<Record<string, any>>({});

  const updateValue = (key: string, value: any) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const normalizeValue = (v: any) => {
    if (v instanceof Date) return formatDateToMySQL(v, false); // ✅ YYYY-MM-DD
    if (typeof v === "string") return v.trim();
    return v;
  };

  const handleSubmit = () => {
    const cleaned = Object.fromEntries(
      Object.entries(values)
        .map(([k, v]) => [k, normalizeValue(v)])
        .filter(([, v]) => v !== null && v !== "" && v !== undefined)
    );

    onSubmit(cleaned);
  };

  const handleClear = () => {
    setValues({});
    onSubmit({}); // ✅ esto hace que la tabla muestre todo
  };

  return (
    <div className={outerClassName}>
      <div className={cardClassName}>
        <div className={bodyClassName}>
          <div className={gridClassName}>
            {filters.map((filter) => {
              const spanClass = filter.colSpanClass ?? "";

              switch (filter.type) {
                case "text":
                  return (
                    <div key={filter.key} className={spanClass}>
                      <InputText
                        placeholder={filter.placeholder}
                        value={values[filter.key] ?? ""}
                        onChange={(e) => updateValue(filter.key, e.target.value)}
                        className="w-full"
                      />
                    </div>
                  );

                case "number":
                  return (
                    <div key={filter.key} className={spanClass}>
                      <InputNumber
                        value={values[filter.key] ?? null}
                        placeholder={filter.placeholder}
                        onValueChange={(e) => updateValue(filter.key, e.value)}
                        className="w-full"
                        useGrouping={false}
                      />
                    </div>
                  );

                case "select":
                  return (
                    <div key={filter.key} className={spanClass}>
                      <Dropdown
                        value={values[filter.key] ?? null}
                        options={filter.options}
                        placeholder={filter.placeholder}
                        onChange={(e) => updateValue(filter.key, e.value)}
                        className="w-full"
                      />
                    </div>
                  );
                
                case "date":
                  return (
                    <div key={filter.key} className={spanClass}>
                      <Calendar
                        value={values[filter.key] ?? null}
                        onChange={(e) => updateValue(filter.key, e.value ?? null)}
                        placeholder={filter.placeholder}
                        className="w-full"
                        dateFormat="yy-mm-dd"
                        showIcon
                      />
                    </div>
                  );

                default:
                  return null;
              }
            })}

            {/* ✅ Botones (buscar + limpiar) */}
            <div className={buttonsWrapperClassName}>
                <Button
                    label={submitButton?.label ?? "Buscar"}
                    icon={submitButton?.icon ?? "pi pi-search"}
                    unstyled
                    className={
                    submitButton?.className ??
                        "p-2 text-slate-50 space-x-2 bg-slate-500 hover:bg-slate-600 dark:bg-slate-700 dark:hover:bg-slate-800 rounded-lg font-medium cursor-pointer w-full"
                    }
                    onClick={handleSubmit}
                />

                {clearButton && (
                    <Button
                        label={clearButton.label ?? "Limpiar"}
                        icon={clearButton.icon ?? "pi pi-times"}
                        unstyled
                        className={
                            clearButton.className ??
                            "p-2 space-x-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-medium cursor-pointer w-full"
                        }
                            onClick={handleClear}
                    />
                )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};