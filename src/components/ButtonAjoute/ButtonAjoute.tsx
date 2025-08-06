import { Button } from "@chakra-ui/react";
import { Plus } from "lucide-react";

interface Tbutton {
  onOpen: () => void;
  title?: string;
}

const ButtonAjoute = ({ onOpen, title }: Tbutton) => {
  return (
    <Button leftIcon={<Plus size={18} />} colorScheme="purple" size="md" onClick={onOpen}>
      {title}
    </Button>
  );
};

export default ButtonAjoute;