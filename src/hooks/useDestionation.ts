import { useCallback, useEffect, useMemo, useState } from "react";
import type { IDestionation } from "../interfaces/IDestionation";
import { 
    DestionationList, 
    CreateDestionation, 
    UpdateDestionation, 
    DeletedDestionation,
    type DestionationQuery
} from "../services/DestionationService";
import { SuccessAlert, ErrorAlert, DeleteAlert } from "../utils/alerts";

type DestionationFilters = Omit<DestionationQuery, "page" | "per_page">;

export const useDestionations = (initialPerPage = 10) => {
    const [destionations, setDestionations] = useState<IDestionation[]>([]);
    const [total, setTotal] = useState<number>(0);

    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const [page, setPage] = useState<number>(1);
    const [perPage, setPerPage] = useState(initialPerPage);
    const [filters, setFilters] = useState<DestionationFilters>({});

    const [modalVisible, setModalVisible] = useState(false);
    const [selectedDestionation, setSelectedDestionation] = useState<IDestionation | null>(null);
    const [isViewing, setIsViewing] = useState(false);

    const query: DestionationQuery = useMemo(
        () => ({ page, per_page: perPage, ...filters }),
        [page, perPage, filters]
    );

    const refetch = useCallback(async () => {
        setLoading(true);
        setError(null);

        try{
            const res = await DestionationList(query);
            setDestionations(res.data.destionations);
            setTotal(res.meta.total);
        } catch (e) {
            console.error(e);
            setError("No se pudieron cargar los Destinos");
        } finally {
            setLoading(false);
        }
    }, [query]);
    
    useEffect(() => {
        refetch();
    }, [refetch]);

    const applyFilters = useCallback((next: DestionationFilters) => {
        setPage(1);
        setFilters(next);
    }, []); 

    const handleNew = () => {
        setSelectedDestionation(null);
        setModalVisible(true);
        setIsViewing(false);
    }

    const handleEdit = (destionation: IDestionation) => {
        setSelectedDestionation(destionation);
        setModalVisible(true);
        setIsViewing(false);
    };

    const handleDelete = async (destionation: IDestionation) => {
         //console.log('Eliminar:', destionation);
        const result = await DeleteAlert(
            `¿Deseas eliminar el destino <b>"${destionation.name}"</b>?`
        );

        if (!result.isConfirmed) return;
            
        try {
            await DeletedDestionation(destionation.id.toString());
            setDestionations(prev => prev.filter(r => r.id !== destionation.id));
            SuccessAlert('Destino eliminado exitosamente');
            refetch();
        } catch (error: any) {
            console.error('Error al eliminar el Destino', error);
            const response = error?.response?.data;
            
            if (response?.errors && typeof response.errors === 'object') {
                const validationErrors = Object.values(response.errors).flat() as string[];
                ErrorAlert('Error al validar los datos', validationErrors);
            } else {
                const message = response?.message || 'Ocurrió un error inesperado';
                ErrorAlert(message);
            }
            throw error;
        }
    };

    const handleView = (destionation: IDestionation) => {
        setSelectedDestionation(destionation);
        setIsViewing(true);
        setModalVisible(true);
    };

    const handleCloseModal = () => {
        setModalVisible(false);
        setSelectedDestionation(null);
        setIsViewing(false);
    }

    const handleSave = async (destionation: IDestionation | Omit<IDestionation, 'id'>) => {
        if ('id' in destionation) {
            
            try {
                const updated = await UpdateDestionation(destionation.id.toString(), {
                    name: destionation.name,
                    description: destionation.description,
                    country_code: destionation.country_code,
                    type: destionation.type
                });
                SuccessAlert('Destino actualizado exitosamente');
                setDestionations(prev =>
                    prev.map(r => (r.id === updated.id ? updated : r))
                );
                setModalVisible(false);
                refetch();
            } catch (error: any) {
                console.error('Error al actualizar el Destino', error);
                const response = error?.response?.data;
                
                if (response?.errors && typeof response.errors === 'object') {
                    const validationErrors = Object.values(response.errors).flat() as string[];
                    ErrorAlert('Error al validar los datos', validationErrors);
                } else {
                    const message = response?.message || 'Ocurrió un error inesperado';
                    ErrorAlert(message);
                }
                throw error;
            }
        } else {
            try {
                const newDestionation = await CreateDestionation({
                    name: destionation.name,
                    description: destionation.description,
                    country_code: destionation.country_code,
                    type: destionation.type
                });
                SuccessAlert('Destino creado exitosamente');
                setDestionations(prev => Array.isArray(prev) ? [...prev, newDestionation] : [newDestionation]);
                setModalVisible(false);
                refetch();
            } catch (error: any) {
                console.error('Error al registrar Destino', error);
                const response = error?.response?.data;
        
                if (response?.errors && typeof response.errors === 'object') {
                    const validationErrors = Object.values(response.errors).flat() as string[];
                    ErrorAlert('Error al validar los datos', validationErrors);
                } else {
                    const message = response?.message || 'Ocurrió un error inesperado';
                    ErrorAlert(message);
                }
                throw error;
            }
        }
    };

    return {
        destionations,
        total,
        loading,
        error,

        page,
        perPage,
        setPage,
        setPerPage,

        filters,
        applyFilters,
        refetch,

        handleNew,
        handleEdit,
        handleDelete,
        handleView,
        modalVisible, 
        setModalVisible, 
        selectedDestionation, 
        setSelectedDestionation,
        handleSave,
        isViewing,
        setIsViewing,
        handleCloseModal,
    }
            
}