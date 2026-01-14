import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { Dropdown } from "primereact/dropdown";
import { Button } from "primereact/button";
import type { IDestionation } from "../../interfaces/IDestionation";
import { useState, useEffect, useCallback } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  countryCodeOptions,
  destinationTypeOptions,
  type CountryCodeType,
  type DestionationType,
} from "../../constants/options";
import { isAxiosError } from "axios";

type Props = {
  visible: boolean;
  onHide: () => void;
  onSubmit: (
    form: IDestionation | Omit<IDestionation, "id">
  ) => Promise<void>;
  destionationToEdit?: IDestionation | null;
  isViewing?: boolean;
};

type DestionationErrorResponse = {
  message?: string;
  errors?: Record<string, string[]>;
};

type DestionationFormState = Omit<IDestionation, "id"> & {
  country_code: CountryCodeType;
  type: DestionationType;
};

export const DestionationForm = ({
  visible,
  onHide,
  onSubmit,
  destionationToEdit,
  isViewing = false,
}: Props) => {
  const { user } = useAuth();

  const [form, setForm] = useState<DestionationFormState>({
    name: "",
    description: "",
    country_code: "VE",
    type: "BEACH",
  });

  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resetForm = useCallback(() => {
    setForm({
        name: "",
        description: "",
        country_code: "VE",
        type: "BEACH",
    });

    setErrors({});
    setIsSubmitting(false);
  }, [user?.id]);

  useEffect(() => {
    if (visible && destionationToEdit) {
      const { id, ...rest } = destionationToEdit;
      void id;
      setForm((prev) => ({
        ...prev,
        ...rest,
      }));
    }

    if (visible && !destionationToEdit) {
      resetForm();
    }
  }, [visible, destionationToEdit, resetForm]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const getErrorMessage = (field: string) => {
    return errors[field] ? (
      <small className="text-red-500">{errors[field][0]}</small>
    ) : null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    try {
      await onSubmit(
        destionationToEdit ? { ...destionationToEdit, ...form } : form
      );
      resetForm();
    } catch (error: unknown) {
      if (isAxiosError<DestionationErrorResponse>(error)) {
        const responseErrors = error.response?.data?.errors;
        if (responseErrors) setErrors(responseErrors);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      header={
        isViewing
          ? "Detalles del Destino"
          : destionationToEdit
          ? "Editar Destino"
          : "Nuevo Destino"
      }
      visible={visible}
      onHide={onHide}
      className="w-full md:w-200 lg:w-280 p-4"
      focusOnShow={true}
      modal
    >
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
                <div className="flex flex-col gap-2">
                    <label
                        htmlFor="name"
                        className="text-gray-700 dark:text-gray-100 font-semibold"
                    >
                        Nombre del destino
                    </label>
                    <InputText
                        name="name"
                        placeholder="Destino"
                        value={form.name}
                        onChange={handleChange}
                        disabled={isSubmitting || isViewing}
                    />
                    {getErrorMessage("name")}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                    <label className="text-gray-700 font-semibold">País</label>
                    <Dropdown
                        value={form.country_code}
                        options={countryCodeOptions}
                        optionLabel="label"
                        optionValue="value"
                        onChange={(e) =>
                            setForm((prev) => ({
                            ...prev,
                            country_code: e.value as CountryCodeType,
                            }))
                        }
                        placeholder="Seleccionar país"
                        disabled={isSubmitting || isViewing}
                        className="w-full"
                    />
                    {getErrorMessage("country_code")}
                </div>
                    
                <div className="flex flex-col gap-2">
                    <label className="text-gray-700 font-semibold">Tipo de destino</label>
                    <Dropdown
                        value={form.type}
                        options={destinationTypeOptions}
                        optionLabel="label"
                        optionValue="value"
                        onChange={(e) =>
                            setForm((prev) => ({
                            ...prev,
                            type: e.value as DestionationType,
                            }))
                        }
                        placeholder="Seleccionar tipo de destino"
                        disabled={isSubmitting || isViewing}
                        className="w-full"
                    />
                    {getErrorMessage("type")}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
                <div className="flex flex-col gap-2">
                    <label
                        htmlFor="description"
                        className="text-gray-700 dark:text-gray-100 font-semibold"
                    >
                        Descripción
                    </label>
                    <InputTextarea
                        name="description"
                        placeholder="Descripción del destino."
                        value={form.description ?? ""}
                        onChange={handleChange}
                        disabled={isSubmitting || isViewing}
                        autoResize
                        rows={5}
                        cols={30}
                    />
                    {getErrorMessage("description")}
                </div>
            </div>

            <div className="flex justify-end gap-2 mt-4">
                <Button
                    label={isViewing ? "Cerrar" : "Cancelar"}
                    className="p-button-secondary"
                    onClick={() => {
                        onHide();
                        resetForm();
                    }}
                    type="button"
                />
                {!isViewing && (
                    <Button
                        label="Guardar"
                        className="p-button-success"
                        type="submit"
                        disabled={isSubmitting}
                    />
                )}
            </div>
        </form>
    </Dialog>
  );
};
