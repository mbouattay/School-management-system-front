import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setMatiereId } from "../store/matieres/matieresSlice";

const UseMatiere = () => {
    const dispatch = useAppDispatch();
    const matiereId = useAppSelector((state) => state.matieres.selectedMatiereId);
    const handleMatiere = (id: string) => {
        const numericId = parseInt(id, 10);
        dispatch(setMatiereId(numericId));
    };
    return {
        handleMatiere,
        matiereId
    }
}

export default UseMatiere;