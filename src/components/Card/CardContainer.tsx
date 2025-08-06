import {
  Badge,
  Box,
  Card,
  CardBody,
  Flex,
  HStack,
  Text,
} from "@chakra-ui/react";
import BtnGroup from "../BtnGroup/BtnGroup";
import type { TMatiere } from "../../types/Matiere.type";


interface CardContainerProps {
  subject: TMatiere;
  onEdit: (Data: any) => void; 
  onDelete: (id:number) => void;
}

const CardContainer = ({ subject,onEdit,onDelete }: CardContainerProps) => {
  const handleEditClick = () => {
    onEdit(subject);
};
  return (
    <Card key={subject.id} bg="white" shadow="sm" borderRadius="lg">
      <CardBody p={6}>
        <Flex justify="space-between" align="flex-start" mb={4}>
          <HStack spacing={3}>
            <Box w={3} h={3} bg={`${subject.color}.500`} borderRadius="full" />
            <Box>
              <Text fontSize="lg" fontWeight="bold" color="gray.800">
                {subject.nom}
              </Text>
             
            </Box>
          </HStack>
          <Badge colorScheme="gray" variant="subtle">
            Coeff. {subject.coefficient}
          </Badge>
        </Flex>
        <Flex justify="flex-end" align="center">
          
          <BtnGroup EditMethod={handleEditClick} DeleteMethode={()=>onDelete(subject.id as number)}/>
        </Flex>
      </CardBody>
    </Card>
  );
};

export default CardContainer;