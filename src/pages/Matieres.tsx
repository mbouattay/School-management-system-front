import {Box,Container,SimpleGrid,useToast} from "@chakra-ui/react";
import PageHeader from "../components/PageHeader/PageHeader";
import PopUp from "../components/Modal/PopUp";
import { useEffect} from "react";
import CardContainer from "../components/Card/CardContainer";
import FormMatiere from "../components/Forms/FormMatiere";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import actGetMatiere from "../store/matieres/act/actGetMatiere";
import UseEditing from "../hooks/UseEditing";
import { deleteMatiere } from "../services/deleteMatiere";
const Matieres = () => {
    const dispatch = useAppDispatch();
    const toast = useToast();
    const { matieres} = useAppSelector((state) => state.matieres);
    useEffect(()=>{
        if(matieres.length===0){
          dispatch(actGetMatiere()) ; 
        }
    },[matieres])
    const {handleEdit,handleCloseModal,editing,isOpen,onClose,onOpen}= UseEditing() ; 
    const handleDeleteMatiere = async (matiereId:number) => {
        try {
                await deleteMatiere(matiereId as number);
                
            toast({
                title: "matieres supprimée avec succès.",
                description: "La matieres a été supprimée.",
                status: "success",
                duration: 3000,
                isClosable: true,
                position: "top-right",
            });
            dispatch(actGetMatiere());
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
                    {/* Page Header */}
                    <PageHeader onOpen={onOpen} btnTitle="Ajouter une matière" PageTitle="Gestion des Matières" sousTitle="Gérer les matières" emploiHeader={false} />
                    <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
                            {matieres.map((subject) => (
                                <CardContainer subject={subject} key={subject.id}  onEdit={handleEdit}  onDelete={handleDeleteMatiere}/>
                            ))}
                    </SimpleGrid>
                </Container>
            </Box>
            <PopUp isOpen={isOpen} onClose={onClose} title={editing?"Modifier une matiére":"Ajouter une matière"}>
                <FormMatiere onClose={handleCloseModal} editingData={editing}/>
            </PopUp>
        </>
    )
}
export default Matieres;