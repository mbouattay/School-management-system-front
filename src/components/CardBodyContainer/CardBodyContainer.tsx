import { Card, CardBody, Flex, Text } from "@chakra-ui/react";
import { Calendar } from "lucide-react";
interface PropsCardBodyContainer{
    children: React.ReactNode;
    title?: string;
}

const CardBodyContainer = ({ children, title }: PropsCardBodyContainer) => {
    return (
          <Card bg="white" shadow="sm" borderRadius="lg">
            <CardBody p={6}>
            <Flex align="center" gap={3} mb={6}>
                <Calendar size={24} color="purple" />
                <Text fontSize="xl" fontWeight="bold" color="gray.800">
                    {title}
                </Text>
            </Flex>
            {children}
        </CardBody>
        </Card>
        
    )
}
export default CardBodyContainer;