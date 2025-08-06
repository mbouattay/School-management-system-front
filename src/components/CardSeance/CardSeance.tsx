import { Card, CardBody, Flex, HStack, Text, useToast} from "@chakra-ui/react";
import { Clock } from "lucide-react";
import BtnGroup from "../BtnGroup/BtnGroup";
import { deleteSeance } from "../../services/deleteSeance";
import { useAppDispatch } from "../../store/hooks";
import actGetemploiDeTemps from "../../store/emploiDeTemps/act/actGetEmploiDeTemps";

interface CardSeanceProps {
    id: number;
    startTime: string;
    endTime: string;
    subject: string;
    teacher: string;
    room: string;
    color: string;
     onEdit:() => void ; 
     ClasseId?: number; 
    }

const CardSeance = ({ id,startTime, endTime, subject, teacher, room, color , onEdit,ClasseId }: CardSeanceProps) => {
      const toast = useToast();
       const dispatch = useAppDispatch();
      const handleDeleteEtudaint = async () => {
        try {
            await deleteSeance(id) ;
            dispatch((actGetemploiDeTemps(ClasseId as number)));
            toast({
                title: "Seance supprimée avec succès.",
                description: "la seance a été supprimée.",
                status: "success",
                duration: 3000,
                isClosable: true,
                position: "top-right",
            });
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
        <Card
            bg={`${color}.50`}
            border="1px"
            borderColor={`${color}.200`}
            shadow="sm"
        >
            <CardBody p={4}>
                <Flex justify="space-between" align="flex-start" mb={2}>
                    <HStack spacing={2}>
                        <Clock size={14} color={`var(--chakra-colors-${color}-600)`} />
                        <Text fontSize="xs" color={`${color}.600`} fontWeight="medium">
                            {startTime} - {endTime}
                        </Text>
                    </HStack>
                    <BtnGroup EditMethod={onEdit} DeleteMethode={handleDeleteEtudaint} />
                </Flex>
                <Text fontSize="sm" fontWeight="bold" color="gray.800" mb={1}>
                    {subject}
                </Text>
                <Text fontSize="xs" color="gray.600" mb={1}>
                    {teacher}
                </Text>
                <Text fontSize="xs" color="gray.500">
                    {room}
                </Text>
            </CardBody>
        </Card>
    );
};
export default CardSeance; 