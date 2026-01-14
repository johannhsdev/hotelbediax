import { ProgressSpinner } from "primereact/progressspinner";
import { useDestionations } from "../../hooks/useDestionation";
import { DestionationTable } from "./DestionationTable";
import { DestionationForm } from "./DestionationModalForm";
import type { DestionationQuery } from "../../services/DestionationService";
import { FilterBar } from "../../components/Filters/FilterBar";
import {
  countryCodeOptions,
  destinationTypeOptions,
} from "../../constants/options";

const Destionation = () => {

    const {
        destionations,
        total,
        loading, 
        error,

        page,
        perPage,
        setPage,
        setPerPage,
        applyFilters,

        handleNew,
        handleEdit,
        handleDelete,
        handleView,
        modalVisible,
        selectedDestionation,
        handleSave,
        isViewing,
        handleCloseModal,
    } = useDestionations(10);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center h-screen gap-4">
                <ProgressSpinner />
                <span className="text-lg text-slate-500 dark:text-slate-50 font-semibold">
                    Cargando destinos...
                </span>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center h-screen">
                <span className="text-lg text-red-500 font-semibold">
                    Error: {error}
                </span>
            </div>
        );
    }

    return(
        <>
            <div className="justify-center items-center text-center py-4.5 flex flex-col gap-4">
                <h1 className="text-2xl font-bold text-slate-500 dark:text-slate-50">
                    Destinos
                </h1>

                <FilterBar
                    gridClassName="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
                    filters={[
                        { type: "text", key: "d_name", placeholder: "Nombre", colSpanClass: "col-span-1" },
                        { type: "text", key: "d_description", placeholder: "Descripción", colSpanClass: "col-span-1" },

                        {
                            type: "select",
                            key: "d_country_code",
                            placeholder: "País",
                            colSpanClass: "col-span-1",
                            options: countryCodeOptions,
                        },

                        {
                            type: "select",
                            key: "d_type",
                            placeholder: "Tipo de destino",
                            colSpanClass: "col-span-1",
                            options: destinationTypeOptions,
                        },
                    ]}
                    buttonsWrapperClassName="col-span-1 md:col-span-2 lg:col-span-4 flex flex-col md:flex-row gap-4"
                    submitButton={{ label: "Buscar" }}
                    clearButton={{ label: "Todos", icon: "pi pi-filter-slash" }}
                    onSubmit={(params) => applyFilters(params as Omit<DestionationQuery, "page" | "per_page">)}
                />
                <div className="w-full p-8 bg-white dark:bg-gray-800 rounded-lg shadow-2xl shadow-slate-200 overflow-auto">
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-md py-4 px-2">
                        <button
                        onClick={() => handleNew()}
                        className="tertiary_button p-2 flex items-center justify-center gap-2"
                        >
                        <i className="pi pi-plus"></i>
                            Nuevo Destino
                        </button>
                    </div>

                    <DestionationTable
                        data={destionations}
                        totalRecords={total}
                        page={page}
                        perPage={perPage}
                        onPageChange={(nextPage, nextPerPage) => {
                            setPage(nextPage);
                            setPerPage(nextPerPage);
                        }}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        onView={handleView}
                    />
                </div>
            </div>

            <DestionationForm
                visible={modalVisible}
                onHide={handleCloseModal}
                onSubmit={handleSave}
                destionationToEdit={selectedDestionation}
                isViewing={isViewing}
            />
        </>
    )
}

export default Destionation