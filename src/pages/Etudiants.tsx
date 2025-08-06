import { useEffect} from "react"

import {
    Box,
    Badge,
    Container,
    useToast,
} from "@chakra-ui/react"
import GenericTable from "../components/GenericTable/GenericTable";
import PopUp from "../components/Modal/PopUp"
import FormEtudiants from "../components/Forms/FormEtudiants"
import PageHeader from "../components/PageHeader/PageHeader"
import ListContainer from "../components/ListContainer/ListContainer";
import BtnGroup from "../components/BtnGroup/BtnGroup";
import UseEditing from "../hooks/UseEditing";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import actGetetudiant from "../store/etudiants/act/actGetEtudaints";
import type { TStudent } from "../types/Student.type";
import { deleteEtudaint } from "../services/deleteEtudaint";
const Etudiants = () => {
    const toast = useToast();
    const dispatch = useAppDispatch();
    const { etudiant } = useAppSelector((state) => state.etudaint);
    useEffect(()=>{
        dispatch(actGetetudiant());
    },[])
    console.log(etudiant,"  etudiant")
    const {handleEdit,handleCloseModal,editing,isOpen,onClose,onOpen}= UseEditing() ; 
    const renderGray = (text: any) => <span style={{ color: "gray" }}>{text}</span>;
    const handleDeleteEtudaint = async (id: number) => {
        try {
            await deleteEtudaint(id) ; 

            toast({
                title: "Etudaint supprimée avec succès.",
                description: "le Etudaint a été supprimée.",
                status: "success",
                duration: 3000,
                isClosable: true,
                position: "top-right",
            });
            dispatch(actGetetudiant());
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
    const columns = [
        {
            header: "matricule",
            render: (student: TStudent) => (
                <span style={{ fontWeight: "bold" }}>{student.matricule}</span>
            ),
        },
        {
            header: "Nom complet",
            render: (student: TStudent) => (
                <span style={{ fontWeight: "bold" }}>{student.nom} {student.prenom}</span>
            ),
        },
        {
            header: "Date de naissance",
            render: (student: TStudent) => {
                const formattedDate = student.dateDeNaissance 
                    ? new Date(student.dateDeNaissance).toLocaleDateString('fr-FR')
                    : '-';
                return renderGray(formattedDate);
            },
        },
        {
            header: "Classe",
            render: (student: TStudent) => (
                <Badge
                    colorScheme="purple"
                    variant="subtle"
                    px={2}
                    py={1}
                    borderRadius="md"
                >
                    {student.classe}
                </Badge>
            ),
        },
        {
            header: "Email",
            render: (student: TStudent) => renderGray(student.email),
        },
        {
            header: "Actions",
            render: (student: TStudent) => (
                <BtnGroup EditMethod={()=>handleEdit(student)} DeleteMethode={()=>handleDeleteEtudaint(Number(student?.id))}/>
            ),
        },
    ];

    return (
        <>
            <Box flex={1} p={6}>
                <Container maxW="full" p={0}>
                    {/* Page Header */}
                    <PageHeader onOpen={onOpen} btnTitle="Ajouter un étudiant" PageTitle="Gestion des Étudiants" sousTitle="Gérer les informations des étudiants" emploiHeader={false} />
                    {/* Students List */}

                    <ListContainer titleListe={`Liste des Enseignants (${etudiant.length})`}>
                        <GenericTable<TStudent>
                            records={etudiant}
                            columns={columns}
                            emptyMessage="Aucun étudiant trouvé."
                        />

                    </ListContainer>
                </Container>
            </Box>
            <PopUp isOpen={isOpen} onClose={onClose} title={editing ? "Modifier un étudiant" : "Ajouter un étudiant"}>
                <FormEtudiants
                    onClose={handleCloseModal}
                    editingData={editing}
                />
            </PopUp>
        </>

    )

}
export default Etudiants; 