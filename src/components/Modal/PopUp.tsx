import { Modal, ModalBody, ModalCloseButton, ModalContent, ModalHeader, ModalOverlay } from "@chakra-ui/react";
import type { ReactNode } from "react";

interface PopUpProps {
    isOpen: boolean;
    title: string;
    onClose: () => void;
    children: ReactNode;
}

const PopUp =({isOpen, title, onClose, children}:PopUpProps)=>{
    return(
        <>
            <Modal isOpen={isOpen} onClose={onClose} size="md" isCentered>
                <ModalOverlay />
                <ModalContent>
                    <ModalHeader>{title}</ModalHeader>
                    <ModalCloseButton />
                    <ModalBody pb={6}>
                        {children}
                    </ModalBody>
                </ModalContent>
            </Modal>
    
        </>
    )
}
export default PopUp ; 