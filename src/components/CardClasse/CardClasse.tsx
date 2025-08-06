import { Badge, Box, Button, Card, CardBody, Flex, HStack, IconButton, Text, useDisclosure } from "@chakra-ui/react";
import { Edit, Eye, Trash2, Users2 } from "lucide-react";
import PopUp from "../Modal/PopUp";
import type { TStudent } from "../../types/Student.type";
interface CardClasseProps {
    classItem: {
        id: string | number;
        name: string;
        level: string | number;
        currentStudents: number;
        maxStudents: number;
        mockStudents:TStudent[]
    };
    onEdit: (classData: any) => void; 
    onDelete: (classId:number) => void;
    originalData: any;
}
const CardClasse = ({  classItem, onEdit, originalData ,onDelete}: CardClasseProps) => {
    const { isOpen, onOpen, onClose } = useDisclosure();
    const handleEditClick = () => {
        onEdit(originalData);
    };
    return (
        <>
        <Card key={classItem.id} bg="white" shadow="sm" borderRadius="lg">
            <CardBody p={6}>
                <Flex justify="space-between" align="flex-start" mb={4}>
                    <Box>
                        <Text fontSize="xl" fontWeight="bold" color="gray.800">
                            {classItem.name}
                        </Text>
                        <Text fontSize="sm" color="gray.500">
                            Niveau {classItem.level}
                        </Text>
                    </Box>
                    <Badge
                        colorScheme={classItem.currentStudents >= classItem.maxStudents ? "red" : "green"}
                        variant="subtle"
                        fontSize="sm"
                    >
                        {classItem.currentStudents}/{classItem.maxStudents}
                    </Badge>
                </Flex>
                <Flex justify="space-between" align="center">
                    <Button
                        leftIcon={<Eye size={16} />}
                        size="sm"
                        variant="ghost"
                        colorScheme="blue"
                        onClick={onOpen}
                    >
                        Voir élèves
                    </Button>
                    <HStack spacing={2}>
                        <IconButton
                            aria-label="Modifier"
                            icon={<Edit size={16} />}
                            size="sm"
                            variant="ghost"
                            colorScheme="blue"
                            onClick={handleEditClick}
                        />
                        <IconButton
                            aria-label="Supprimer"
                            icon={<Trash2 size={16} />}
                            size="sm"
                            variant="ghost"
                            colorScheme="red"
                            onClick={()=>onDelete(classItem.id as number)}
                        />
                    </HStack>
                </Flex>
            </CardBody>
        </Card>
        <PopUp isOpen={isOpen} onClose={onClose} title={`Étudiants de la classe ${classItem.name}`}>
            <Flex align="center" gap={2} mb={4}>
                <Users2 size={18} color="#888" />
                <Text color="gray.500" fontSize="sm">{classItem.mockStudents.length} étudiants inscrits</Text>
            </Flex>
            <Box borderRadius="md" overflowX="auto">
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr style={{ borderBottom: "1px solid #eee" }}>
                            <th style={{ textAlign: "left", color: "#888", fontWeight: 500, padding: "8px 0" }}>Nom</th>
                            <th style={{ textAlign: "left", color: "#888", fontWeight: 500, padding: "8px 0" }}>Email</th>
                        </tr>
                    </thead>
                    <tbody>
                        {classItem.mockStudents.map((student) => (
                            <tr key={student.email} style={{ borderBottom: "1px solid #f3f3f3" }}>
                                <td style={{ fontWeight: 600, color: "#222", padding: "8px 0" }}>{student.nom} {student.prenom}</td>
                                <td style={{ color: "#444", padding: "8px 0" }}>{student.email}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Box>
        </PopUp>
        </>
    )
}
export default CardClasse; 