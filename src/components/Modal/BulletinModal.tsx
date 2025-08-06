import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  VStack,
  HStack,
  Text,
  Box,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Progress,
  Badge,
  Divider,
} from "@chakra-ui/react"
import { FileText} from "lucide-react"
import { Formik, Form } from "formik"
import * as Yup from "yup"
import { useEffect } from "react"
import actGetOneBulletin from "../../store/bulletins/act/actGetOneBulletin"
import { useAppDispatch, useAppSelector } from "../../store/hooks"

// Types pour les données du bulletin
interface Note {
  id: number
  note: number
  type: string
}

interface Module {
  matiere: string
  notes: Note[]
  moyenneModulaire: number
}

interface Etudiant {
  id: number
  nom: string
  prenom: string
}

interface BulletinDetails {
  etudiant: Etudiant
  modules: Module[]
  moyenneGenerale: number
  resultat: string
}

interface BulletinModalProps {
  isOpen: boolean
  onClose: () => void
  student: number
  trimester: string
}

const validationSchema = Yup.object({
  appreciation: Yup.string().required("L'appréciation est requise"),
})

// Fonction pour déterminer la couleur selon la note
const getGradeColor = (average: number): string => {
  if (average >= 16) return "green.500"
  if (average >= 12) return "orange.500"
  return "red.500"
}

// Fonction pour déterminer le colorScheme pour le Progress
const getProgressColorScheme = (average: number): string => {
  if (average >= 16) return "green"
  if (average >= 12) return "orange"
  return "red"
}

// Fonction pour déterminer l'appréciation selon la moyenne
const getAppreciation = (average: number): string => {
  if (average >= 16) return "Excellent niveau"
  if (average >= 14) return "Bon niveau"
  if (average >= 12) return "Niveau satisfaisant"
  if (average >= 10) return "Niveau passable"
  return "Niveau insuffisant"
}

// Fonction pour déterminer la couleur du badge
const getBadgeColorScheme = (average: number): string => {
  if (average >= 16) return "green"
  if (average >= 14) return "blue"
  if (average >= 12) return "orange"
  return "red"
}

export default function BulletinModal({ isOpen, onClose, student, trimester }: BulletinModalProps) {
  const dispatch = useAppDispatch();
  const { bulletinDetails }: { bulletinDetails: BulletinDetails | null } = useAppSelector((state) => state.Bulletins);

  useEffect(() => {
    if (student && trimester) {
      dispatch(actGetOneBulletin({ etudiantId: student, trimester }));
    }
  }, [student, trimester, dispatch])

  // Si les données ne sont pas encore chargées
  if (!bulletinDetails) {
    return (
      <Modal isOpen={isOpen} onClose={onClose} size="6xl">
        <ModalOverlay />
        <ModalContent maxH="90vh" overflowY="auto">
          <ModalHeader>Chargement...</ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={6}>
            <Text>Chargement des données du bulletin...</Text>
          </ModalBody>
        </ModalContent>
      </Modal>
    )
  }

  const { etudiant, modules, moyenneGenerale, resultat } = bulletinDetails;
  const studentName = `${etudiant.prenom} ${etudiant.nom}`;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="6xl">
      <ModalOverlay />
      <ModalContent maxH="90vh" overflowY="auto">
        <ModalHeader>
          <HStack spacing={3}>
            <Box bg="purple.100" p={2} borderRadius="md">
              <FileText color="purple" size={20} />
            </Box>
            <Text>
              Bulletin de {studentName} - {trimester}
            </Text>
          </HStack>
        </ModalHeader>
        <ModalCloseButton />

        <ModalBody pb={6}>
          <Formik
            initialValues={{ appreciation: "Travail satisfaisant, peut mieux faire." }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
              console.log("Form submitted:", values)
            }}
          >
            {() => (
              <Form>
                <VStack spacing={6} align="stretch">
                  {/* Student Information */}
                  <HStack spacing={8} align="start">
                    <VStack align="start" spacing={2} flex={1}>
                      <Text fontSize="lg" fontWeight="bold" color="gray.700">
                        Informations élève
                      </Text>
                      <Text>
                        <strong>Nom :</strong> {studentName}
                      </Text>
                      <Text>
                        <strong>ID :</strong> {etudiant.id}
                      </Text>
                      <Text>
                        <strong>Période :</strong> {trimester}
                      </Text>
                    </VStack>

                    <VStack align="start" spacing={2} flex={1}>
                      <Text fontSize="lg" fontWeight="bold" color="gray.700">
                        Résultats
                      </Text>
                      <Text>
                        <strong>Moyenne générale :</strong>{" "}
                        <Text as="span" color={getGradeColor(moyenneGenerale)} fontWeight="bold">
                          {moyenneGenerale.toFixed(2)}/20
                        </Text>
                      </Text>
                      <Text>
                        <strong>Résultat :</strong>{" "}
                        <Badge 
                          colorScheme={resultat === "admis" ? "green" : "red"}
                          variant="solid"
                        >
                          {resultat.toUpperCase()}
                        </Badge>
                      </Text>
                    </VStack>

                    <VStack align="start" spacing={2} flex={1}>
                      <Text fontSize="lg" fontWeight="bold" color="gray.700">
                        Appréciation générale
                      </Text>
                      <Text fontSize="sm" color="gray.600">
                        {getAppreciation(moyenneGenerale)}
                      </Text>
                    </VStack>
                  </HStack>

                  <Divider />

                  {/* Subject Details */}
                  <VStack align="start" spacing={4}>
                    <Text fontSize="xl" fontWeight="bold" color="gray.800">
                      Détail par matière
                    </Text>

                    <Table variant="simple" size="sm">
                      <Thead>
                        <Tr>
                          <Th>Matière</Th>
                          <Th>Notes obtenues</Th>
                          <Th>Moyenne</Th>
                          <Th>Appréciation</Th>
                        </Tr>
                      </Thead>
                      <Tbody>
                        {modules.map((module: Module, index: number) => (
                          <Tr key={index}>
                            <Td fontWeight="medium">{module.matiere}</Td>
                            <Td>
                              <VStack align="start" spacing={1}>
                                {module.notes.map((note: Note) => (
                                  <Text 
                                    key={note.id} 
                                    fontSize="sm" 
                                    color={note.type === "controlle" ? "blue.500" : "orange.500"}
                                  >
                                    {note.note}/20 ({note.type})
                                  </Text>
                                ))}
                              </VStack>
                            </Td>
                            <Td>
                              <HStack spacing={2}>
                                <Text
                                  fontWeight="bold"
                                  color={getGradeColor(module.moyenneModulaire)}
                                >
                                  {module.moyenneModulaire.toFixed(2)}/20
                                </Text>
                                <Progress
                                  value={(module.moyenneModulaire / 20) * 100}
                                  size="sm"
                                  w="60px"
                                  colorScheme={getProgressColorScheme(module.moyenneModulaire)}
                                />
                              </HStack>
                            </Td>
                            <Td>
                              <Badge
                                colorScheme={getBadgeColorScheme(module.moyenneModulaire)}
                                variant="subtle"
                              >
                                {getAppreciation(module.moyenneModulaire)}
                              </Badge>
                            </Td>
                          </Tr>
                        ))}
                      </Tbody>
                    </Table>
                  </VStack>

                 
                </VStack>
              </Form>
            )}
          </Formik>
        </ModalBody>
      </ModalContent>
    </Modal>
  )
}