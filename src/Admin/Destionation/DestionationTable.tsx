import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Tooltip } from 'primereact/tooltip';
import type { IDestionation } from "../../interfaces/IDestionation";
import { countryCodeLang, destionationTypeLang } from "../../utils/translates";
import type { CountryCodeType, DestionationType } from "../../constants/options";

type Props = {
    data: IDestionation[];

    totalRecords: number;
	page: number;
	perPage: number;
	onPageChange: (page: number, perPage: number) => void;

    onEdit: (destionation: IDestionation) => void;
    onDelete: (destionation: IDestionation) => void;
    onView: (destionation: IDestionation) => void;
}

export const DestionationTable = ({
    data,
    totalRecords,
    page,
    perPage,
    onPageChange,
    onEdit,
    onDelete,
    onView
}: Props) => {

    const descriptionBodyTemplate = (destionation: IDestionation) => {
        const maxLength = 50;
        const text = destionation.description || '';
        return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
    };

    const countryCodeBodyTemplate = (d: IDestionation) => {
        const key = d.country_code as CountryCodeType | undefined;
        return key ? (countryCodeLang[key] ?? key) : "-";
    };

    const typeBodyTemplate = (d: IDestionation) => {
        const key = d.type as DestionationType | undefined;
        return key ? (destionationTypeLang[key] ?? key) : "-";
    };

   const actionBodyTemplate = (destionation: IDestionation) => {
           return (
               <div className="flex gap-2 justify-center">
                   <Tooltip target=".destionations-view-btn" content="Ver Destino" position="top" />
                   <button 
                       onClick={() => onView(destionation)}
                       className='text-gray-500 hover:bg-gray-200 rounded-2xl hover:text-slate-500 cursor-pointer hover:shadow-2xl hover:shadow-slate-800 destionations-view-btn'
                   >
                       <i className='pi pi-eye p-2'></i>
                   </button>

                <Tooltip target=".destionations-edit-btn" content="Editar Destino" position="top" />
                   <button 
                       onClick={() => onEdit(destionation)}
                       className='text-gray-500 hover:bg-gray-200 rounded-2xl hover:text-slate-500 cursor-pointer hover:shadow-2xl hover:shadow-slate-800 destionations-edit-btn'
                   >
                       <i className='pi pi-pen-to-square p-2'></i>
                   </button>

                    <Tooltip target=".destionations-delete-btn" content="Eliminar Destino" position="top" />
                    <button 
                        onClick={() => onDelete(destionation)}
                        className='text-gray-500 hover:bg-gray-200 rounded-2xl hover:text-red-500 cursor-pointer hover:shadow-2xl hover:shadow-red-800 destionations-delete-btn'
                    >
                       <i className='pi pi-trash p-2'></i>
                   </button>
               </div>
           );
       };


       const header = (
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-2 justify-between items-start sm:items-center">
            <h5 className="m-0 text-base sm:text-lg text-gray-800 dark:text-gray-100">Listado de Destinos</h5>
        </div>
    );

    const emptyMessage = (
        <div className="flex items-center justify-center p-4 text-gray-500 font-medium">
            No hay Destinos disponibles.
        </div>
    );

    return (
        <DataTable
            value={data}
            lazy
            paginator
            totalRecords={totalRecords}
            rows={perPage}
            first={(page - 1) * perPage}
            onPage={(e) => {
				const nextPerPage = e.rows;
				const nextPage = Math.floor((e.first ?? 0) / nextPerPage) + 1;
				onPageChange(nextPage, nextPerPage);
			}}
            rowsPerPageOptions={[5, 10, 25, 50]}
            tableStyle={{ minWidth: '50rem' }}
            className='shadow-2xs shadow-slate-100'
            emptyMessage={emptyMessage}
            paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
            currentPageReportTemplate="Mostrando {first} al {last} de {totalRecords} Destinos"
            header={header}
        >
            <Column field="id" header="#ID" className="min-w-20" />
            <Column field="name" header="Destino" className="min-w-40" />
            <Column field="description" header="Descripción" body={descriptionBodyTemplate} className="min-w-48" />
            <Column field="country_code" header="Codigo de Pais" body={countryCodeBodyTemplate} className="min-w-40" />
            <Column field="type" header="Tipo de Destino" body={typeBodyTemplate} className="min-w-40" />
            <Column header="Acciones" body={actionBodyTemplate} className="min-w-20" />
        </DataTable>
    );
};
