import { useDisclosure } from "@chakra-ui/react";
import { useState } from "react";
const UseEditing = () => {
    const { isOpen,onOpen, onClose } = useDisclosure();
    const [editing, setEditingClass] = useState<any | undefined>(undefined);
    const handleEdit = (Data: any) => {
       
        setEditingClass(Data);
        onOpen();
    };
    const handleCloseModal = () => {
        setEditingClass(undefined);
        onClose();
    };
    return {
        handleCloseModal,
        handleEdit,
        editing,
        isOpen,
        onOpen,
        onClose,
    }

}
export default UseEditing;