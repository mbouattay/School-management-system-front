import { useDisclosure } from "@chakra-ui/react"
import PageHeader from "../components/PageHeader/PageHeader"
import CardBodyContainer from "../components/CardBodyContainer/CardBodyContainer";
import GenericTable from "../components/GenericTable/GenericTable";
import { Badge } from "@chakra-ui/react";
import BtnGroup from "../components/BtnGroup/BtnGroup";
import PopUp from "../components/Modal/PopUp";
import FormNote from "../components/Forms/FormNote";
import {useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import actGetNote from "../store/note/act/actGetNote";
import UseClasse from "../hooks/UseClasse";
import UseMatiere from "../hooks/UseMatiere";

const Note = () => {
    const { isOpen, onOpen, onClose } = useDisclosure();
    const dispatch = useAppDispatch();

    const { classeId } = UseClasse();
    const { matiereId } = UseMatiere();
    const { notes } = useAppSelector((state) => state.notes);
    useEffect(() => {
        if (matiereId && classeId) {
            dispatch(actGetNote({ matiereId, classeId }));
        }
    }, [matiereId, classeId]);
    const columns = [
        {
            header: "Élève",
            render: (row: any) => row.etudiant.nom + " " + row.etudiant.prenom
        },
        {
            header: "Type",
            render: (row: any) => (
                <Badge colorScheme={row.type === "controlle" ? "blue" : "orange"} variant="subtle">
                    {row.type}
                </Badge>
            )
        },
        {
            header: "Note",
            render: (row: any) => (
                <span style={{ color: row.note < 13 ? '#E57373' : row.note > 16 ? '#43A047' : '#FBC02D', fontWeight: 600 }}>
                    {row.note}/{20}
                </span>
            )
        },
        {
            header: "trimester",
            render: (row: any) => row.trimester
        },
        {
            header: "Coeff.",
            render: (row: any) => (
                <Badge borderRadius="full" px={2} colorScheme="gray">{row.coefficient}</Badge>
            )
        },
        {
            header: "Actions",
            render: (row: any) => (
                <BtnGroup />
            )
        }
    ];
    return (
        <>
            <PageHeader onOpen={onOpen} btnTitle="Ajouter une note" PageTitle="Gestion de notes" sousTitle="Saisir et gérer les notes de éleve " emploiHeader={false} showNoteFilters={true} />
            <CardBodyContainer title="Notes" >
                <GenericTable records={notes} columns={columns} />
            </CardBodyContainer>
            <PopUp isOpen={isOpen} onClose={onClose} title="Ajouter une note">
                <FormNote onClose={onClose} idClasse={classeId} idMatiere={matiereId} />
            </PopUp>
        </>
    )
}
export default Note