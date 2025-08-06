import { HStack, IconButton } from "@chakra-ui/react";
import { Edit, Trash2 } from "lucide-react";
interface BtnGroupProps {
  
    EditMethod: () => void; 
    DeleteMethode:()=>void;
  }
const BtnGroup = ({EditMethod,DeleteMethode}:BtnGroupProps) => {
    return (
        <HStack spacing={2}>
            <IconButton
                aria-label="Modifier"
                icon={<Edit size={14} />}
                 size="xs"
                variant="ghost"
                colorScheme="blue"
                onClick={EditMethod}

            />
            <IconButton
                aria-label="Supprimer"
                icon={<Trash2 size={14} />}
                 size="xs"
                variant="ghost"
                colorScheme="red"
                onClick={DeleteMethode}

            />
        </HStack>
    )
}
export default BtnGroup;