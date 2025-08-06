import { useDisclosure } from "@chakra-ui/react";
import PageHeader from "../components/PageHeader/PageHeader"
import {
  Box,
  VStack,
  HStack,
  Text,
  Button,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Badge,
  Progress,
  Card,
  CardBody,
} from "@chakra-ui/react"
import {
  FileText,
  Eye,
  Download,
  TrendingUp,
  TrendingDown,
} from "lucide-react"
import { useEffect,useState} from "react"
import UseClasse from "../hooks/UseClasse";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import actGetBulletins from "../store/bulletins/act/actGetBulletins";
import actGetStatsMoyenne from "../store/bulletins/act/actGetStatsMoyenne";
import BulletinModal from "../components/Modal/BulletinModal";
interface Note {
  id: number;
  note: number;
  type: string;
}
interface Module {
  matiere: string;
  notes: Note[];
  moyenneModulaire: number;
}

const Bulletins = () => {
  const {isOpen, onOpen, onClose} = useDisclosure();
  const [selectedTrimester, setSelectedTrimester] = useState("Premier trimestre");
   const [selectedStudent, setSelectedStudent] = useState<number>(0)
  const { classeId } = UseClasse();
  const dispatch = useAppDispatch();
  const { Bulletins,statsMoyenne } = useAppSelector((state) => state.Bulletins);

  const handleViewBulletin = (id:number) => {
    setSelectedStudent(id);
    onOpen();
  }

  useEffect(() => {
    if (classeId && selectedTrimester) {
      dispatch(actGetBulletins({ classeId, trimester: selectedTrimester }));  
      dispatch(actGetStatsMoyenne({ classeId, trimester: selectedTrimester }));  
    }
  }, [classeId, selectedTrimester, dispatch]);
  const getGradeColor = (moyenne: number) => {
    if (moyenne >= 16) return "green.500";
    if (moyenne >= 12) return "orange.500";
    return "red.500";
  };
  const getProgressColorScheme = (moyenne: number) => {
    if (moyenne >= 16) return "green";
    if (moyenne >= 12) return "orange";
    return "red";
  };

  return (
    <>
      <PageHeader 
        onOpen={onOpen} 
        btnTitle="Ajouter une note" 
        PageTitle="Bulletins de Notes" 
        sousTitle="Consultation et génération des bulletins" 
        emploiHeader={false} 
        showNoteFilters={true} 
        bulletinHeader={true} 
        setSelectedTrimester={setSelectedTrimester} 
        selectedTrimester={selectedTrimester}  
      />
      
      <Box flex={1}>
        <VStack align="start" spacing={6}>
          <HStack spacing={6} w="full">
            <Card flex={1}>
              <CardBody>
                <HStack justify="space-between">
                  <VStack align="start" spacing={1}>
                    <Text fontSize="sm" color="gray.600">
                      Moyenne de classe
                    </Text>
                    <Text fontSize="2xl" fontWeight="bold" color="orange.500">
                      {statsMoyenne?.avg?.toFixed(2)}/20
                    </Text>
                  </VStack>
                  <Box bg="purple.100" p={3} borderRadius="lg">
                    <FileText color="purple" size={24} />
                  </Box>
                </HStack>
              </CardBody>
            </Card>

            <Card flex={1}>
              <CardBody>
                <HStack justify="space-between">
                  <VStack align="start" spacing={1}>
                    <Text fontSize="sm" color="gray.600">
                      Meilleure moyenne
                    </Text>
                    <Text fontSize="2xl" fontWeight="bold" color="green.500">
                      {statsMoyenne?.max?.toFixed(2)}/20
                    </Text>
                  </VStack>
                  <Box bg="green.100" p={3} borderRadius="lg">
                    <TrendingUp color="green" size={24} />
                  </Box>
                </HStack>
              </CardBody>
            </Card>

            <Card flex={1}>
              <CardBody>
                <HStack justify="space-between">
                  <VStack align="start" spacing={1}>
                    <Text fontSize="sm" color="gray.600">
                      Plus faible moyenne
                    </Text>
                    <Text fontSize="2xl" fontWeight="bold" color="red.500">
                      {statsMoyenne?.min?.toFixed(2)}/20
                    </Text>
                  </VStack>
                  <Box bg="red.100" p={3} borderRadius="lg">
                    <TrendingDown color="red" size={24} />
                  </Box>
                </HStack>
              </CardBody>
            </Card>
          </HStack>

          <Card w="full">
            <CardBody p={0}>
              <VStack align="start" spacing={4} p={6}>
                <HStack spacing={3}>
                  <Box bg="purple.100" p={2} borderRadius="md">
                    <FileText color="purple" size={20} />
                  </Box>
                  <Text fontSize="xl" fontWeight="bold">
                    Bulletins - {selectedTrimester}
                  </Text>
                </HStack>

                <Table variant="simple">
                  <Thead>
                    <Tr>
                      <Th>Élève</Th>
                      <Th>Moyenne générale</Th>
                      <Th>Détail par matière</Th>
                      <Th>Actions</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {Bulletins && Bulletins.map((bulletin) => (
                      <Tr key={bulletin.etudiant.id}>
                        <Td>
                          <Text fontWeight="medium">
                            {bulletin.etudiant.prenom} {bulletin.etudiant.nom}
                          </Text>
                        </Td>
                        <Td>
                          <HStack spacing={3}>
                            <Text
                              fontSize="lg"
                              fontWeight="bold"
                              color={getGradeColor(bulletin.moyenneGenerale)}
                            >
                              {Math.round(bulletin.moyenneGenerale * 100) / 100}/20
                            </Text>
                            <Progress
                              value={(bulletin.moyenneGenerale / 20) * 100}
                              size="sm"
                              w="100px"
                              colorScheme={getProgressColorScheme(bulletin.moyenneGenerale)}
                            />
                          </HStack>
                        </Td>
                        <Td>
                          <HStack spacing={2} flexWrap="wrap">
                            {bulletin.modules.map((module: Module, index: number) => (
                              <Badge 
                                key={index} 
                                colorScheme={
                                  index % 3 === 0 ? "green" : 
                                  index % 3 === 1 ? "blue" : "purple"
                                } 
                                variant="subtle"
                              >
                                {module.matiere}: {Math.round(module.moyenneModulaire * 100) / 100}
                              </Badge>
                            ))}
                            {bulletin.modules.length > 3 && (
                              <Badge>+{bulletin.modules.length - 3}</Badge>
                            )}
                          </HStack>
                        </Td>
                        <Td>
                          <HStack spacing={2}>
                            <Button
                              size="sm"
                              leftIcon={<Eye size={16} />}
                              variant="ghost"
                              onClick={()=>handleViewBulletin(bulletin.etudiant.id)}
                            >
                              Voir
                            </Button>
                            <Button 
                              size="sm" 
                              leftIcon={<Download size={16} />} 
                              variant="ghost"
                            >
                              PDF
                            </Button>
                          </HStack>
                        </Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>

                {(!Bulletins || Bulletins.length === 0) && (
                  <Box textAlign="center" py={8}>
                    <Text color="gray.500">
                      Aucun bulletin disponible pour ce trimestre
                    </Text>
                  </Box>
                )}
              </VStack>
            </CardBody>
          </Card>
        </VStack>
      </Box>
        <BulletinModal isOpen={isOpen} onClose={onClose} student={selectedStudent} trimester={selectedTrimester} />
    </>
  )
}

export default Bulletins;