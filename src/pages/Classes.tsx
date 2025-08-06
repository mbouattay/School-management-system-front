import { Box,Container,SimpleGrid,useToast}from "@chakra-ui/react";
import PageHeader from "../components/PageHeader/PageHeader";
import PopUp from "../components/Modal/PopUp";
import CardClasse from "../components/CardClasse/CardClasse";
import FormClasse from "../components/Forms/FormClasse";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { useEffect } from "react";
import actGetClasses from "../store/classes/act/actGetClasses";
import { deleteClasse } from "../services/deleteClasse";
import UseEditing from "../hooks/UseEditing";
const Classes = () => {
    const dispatch = useAppDispatch();
    const toast = useToast();
    const { records } = useAppSelector((state) => state.classes);
    const { handleEdit, handleCloseModal, editing, isOpen, onClose, onOpen } = UseEditing();
    useEffect(() => {
      
            dispatch(actGetClasses());
    }, [dispatch]);
    const handleDeleteClass = async (classId: number) => {
        try {
            await deleteClasse(classId as number);

            toast({
                title: "Classe supprimée avec succès.",
                description: "La classe a été supprimée.",
                status: "success",
                duration: 3000,
                isClosable: true,
                position: "top-right",
            });
            dispatch(actGetClasses());
        } catch (error) {
            toast({
                title: "Erreur lors de la suppression.",
                description: error as string,
                status: "error",
                duration: 3000,
                isClosable: true,
                position: "top-right",
            });
        }
    };
    return (
        <>
            <Box flex={1} p={6}>
                <Container maxW="full" p={0}>
                    <PageHeader onOpen={onOpen} btnTitle="Créer une classe" PageTitle="Gestion des Classes" sousTitle="Gérer les classes" emploiHeader={false} />
                    <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
                        {records.map((classItem) => (
                            <CardClasse key={classItem.id}
                                classItem={{
                                    id: classItem.id || 0,
                                    name: classItem.nom,
                                    level: classItem.niveau,
                                    currentStudents: classItem.nombreEtudiants || 0,
                                    maxStudents: classItem.capacite_max,
                                    mockStudents: classItem.etudiants || []
                                }}
                                onEdit={handleEdit}
                                originalData={classItem}
                                onDelete={handleDeleteClass}
                            />
                        ))}
                    </SimpleGrid>
                </Container>
            </Box>
            <PopUp isOpen={isOpen} onClose={onClose} title={editing ? "Modifier la classe" : "Créer une classe"}>
                <FormClasse onClose={handleCloseModal} editingData={editing} />
            </PopUp>
        </>
    )
}
export default Classes;