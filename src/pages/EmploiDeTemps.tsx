
import PageHeader from "../components/PageHeader/PageHeader"
import CardBodyContainer from "../components/CardBodyContainer/CardBodyContainer"
import EmploiDeTempsTable from "../components/EmploiDeTempsTable/EmploiDeTempsTable"
import PopUp from "../components/Modal/PopUp"
import FormCreneau from "../components/Forms/FormCreneau"
import { useEffect } from "react"
import { useAppDispatch, useAppSelector } from "../store/hooks"
import actGetemploiDeTemps from "../store/emploiDeTemps/act/actGetEmploiDeTemps"
import UseClasse from "../hooks/UseClasse"
import UseEditing from "../hooks/UseEditing"
const EmploiDeTemps = () => {
    const {handleEdit,handleCloseModal,editing,isOpen,onClose,onOpen}= UseEditing() ; 
    const dispatch = useAppDispatch();
    const { emploiDeTemps } = useAppSelector((state) => state.emploiDeTemps);
    const { classeId } = UseClasse();
    console.log(editing)
    useEffect(() => {
        if (classeId !== undefined) { 
            dispatch(actGetemploiDeTemps(classeId))
        }
    }, [classeId]) 
    return (
        <>
            <PageHeader 
                onOpen={onOpen} 
                btnTitle="Ajouter un créneau" 
                PageTitle="Emploi du Temps" 
                sousTitle="Gérer les créneaux horaires par classe" 
                emploiHeader={true} 
            />
            <CardBodyContainer title={`Emploi du temps (${emploiDeTemps.nomClasse})`}>
                <EmploiDeTempsTable seance={emploiDeTemps.seances} EditMethode={handleEdit} ClasseId={classeId} />
            </CardBodyContainer>
            <PopUp isOpen={isOpen} onClose={onClose} title="Ajouter un créneau">
               <FormCreneau onClose={handleCloseModal} emploiDeTempsId={emploiDeTemps.id} ClasseId={classeId} editingData={editing}/>
            </PopUp>
        </>
    )
}
export default EmploiDeTemps