
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setClasseId } from "../store/classes/classesSlice";

const UseClasse = () => {
    const dispatch = useAppDispatch();
    const classeId = useAppSelector((state) => state.classes.selectedClasseId);
    const handleClasse = (id: string) => {
        const numericId = parseInt(id, 10);
        dispatch(setClasseId(numericId));
    };

    return {
        handleClasse,
        classeId
    }
}

export default UseClasse;