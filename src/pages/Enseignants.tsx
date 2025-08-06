import { Box, Container, Badge, HStack, useToast} from "@chakra-ui/react";
import PageHeader from "../components/PageHeader/PageHeader";
import ListContainer from "../components/ListContainer/ListContainer";
import PopUp from "../components/Modal/PopUp";
import GenericTable from "../components/GenericTable/GenericTable";
import BtnGroup from "../components/BtnGroup/BtnGroup";
import FormEnseignants from "../components/Forms/FormEnseignants";
import UseEditing from "../hooks/UseEditing";
import  { deleteEnseignants } from "../services/deleteEnseignants";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import actGetenseignants from "../store/enseignants/act/actGetEnseignants";
import { useEffect } from "react";
import type { Tteacher } from "../types/teacher.type";


const Enseignants = () => {
  const toast = useToast();
    const dispatch = useAppDispatch();
  const {handleEdit,handleCloseModal,editing,isOpen,onClose,onOpen}= UseEditing() ;
  const {enseignants}=useAppSelector((state)=>state.enseignants)
  useEffect(()=>{
    dispatch(actGetenseignants());
  },[]) 
  const columns = [
    {
      header: "Nom complet",
      render: (e: Tteacher) => <Box fontWeight="semibold">{e.nom} {e.prenom}</Box>,
    },
    {
      header: "Email",
      render: (e: Tteacher) => e.email,
    },
    {
      header: "specialite",
      render: (e: Tteacher) => (
        <HStack spacing={2}>
         
            <Badge  colorScheme="blue" variant="subtle" px={2} py={0.5} borderRadius="md">{e.specialite}</Badge>
        
        </HStack>
      ),
    },
    {
      header: "Actions",
      render: (e: Tteacher) => (
        <BtnGroup EditMethod={()=>handleEdit(e)} DeleteMethode={()=>handleDeleteEnseignants(Number(e?.id))}/>
      ),
    },
  ];
  const handleDeleteEnseignants = async (id: number) => {
    try {
        await deleteEnseignants(id) ; 

        toast({
            title: "Enseignant supprimée avec succès.",
            description: "l' Enseignants a été supprimée.",
            status: "success",
            duration: 3000,
            isClosable: true,
            position: "top-right",
        });
        dispatch(actGetenseignants());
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
          <PageHeader onOpen={onOpen} btnTitle="Ajouter un enseignant" PageTitle="Gestion des Enseignants" sousTitle="Gérer les informations des enseignants" emploiHeader={false} />
          {/* Enseignants List */}
          <ListContainer titleListe={`Liste des Enseignants (${enseignants.length})`}> 
            {/* Table */}
            <GenericTable<Tteacher> records={enseignants} columns={columns} emptyMessage="Aucun enseignant trouvé" />
          </ListContainer>
        </Container>
      </Box>
      <PopUp isOpen={isOpen} onClose={onClose} title={editing ? "Modifier un enseignant" : "Ajouter un enseignant"}>
        <FormEnseignants onClose={handleCloseModal}  editingData={editing} />
      </PopUp>
    </>
  );
};

export default Enseignants;