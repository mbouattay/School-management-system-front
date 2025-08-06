import { Button, FormControl, FormErrorMessage, FormLabel, HStack, Input, Select, useToast, VStack } from "@chakra-ui/react";
import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { useEffect } from "react";
import actGetClasses from "../../store/classes/act/actGetClasses";
import actGetenseignants from "../../store/enseignants/act/actGetEnseignants";
import actGetMatiere from "../../store/matieres/act/actGetMatiere";
import actAddSeance from "../../store/seance/act/actAddSeance";
import actGetemploiDeTemps from "../../store/emploiDeTemps/act/actGetEmploiDeTemps";
import type { TSeance } from "../../types/Seance.type";

const jours = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"];
const heures = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00",
  "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00"
];

const CreneauSchema = Yup.object({
  jour: Yup.string().required("Le jour est requis"),
  heureDeDebut: Yup.string().required("L'heure de début est requise"),
  heureDeFin: Yup.string().required("L'heure de fin est requise"),
  matiereId: Yup.string().required("La matière est requise"),
  enseignantId: Yup.string().required("L'enseignant est requis"),
  salle: Yup.string().required("La salle est requise"),
});
interface FormCreneauProps {
  onClose: () => void;
  emploiDeTempsId: number;
  ClasseId?: number;
  editingData?: TSeance; // Type à ajuster selon vos données
}

const FormCreneau = ({ onClose, emploiDeTempsId,ClasseId,editingData }: FormCreneauProps) => {
  const dispatch = useAppDispatch();
  const toast = useToast();
  const { records } = useAppSelector((state) => state.classes);
  const { enseignants } = useAppSelector((state) => state.enseignants);
  const { matieres } = useAppSelector((state) => state.matieres);
  const initialValues = {
  jour:editingData?.jour || "",
  heureDeDebut:editingData?.heureDeDebut || "",
  heureDeFin:editingData?.heureDeFin || "",
  matiereId:editingData?.matiereId || "",
  enseignantId:editingData?.enseignantId || "",
  salle: editingData?.salle || "",
};
  useEffect(() => {
    if (records.length === 0) {
      dispatch(actGetClasses())
    }
    if (enseignants.length === 0) {
      dispatch(actGetenseignants())
    }
    if (matieres.length === 0) {
      dispatch(actGetMatiere())
    }
  }, [])

  const handleSubmit = async (values: typeof initialValues) => {
    try {
       const newSeance = {
      jour: values.jour,
      heureDeDebut: values.heureDeDebut,
      heureDeFin: values.heureDeFin,
      salle: values.salle,
      emploiDeTempsId: Number(emploiDeTempsId),
      matiereId: Number(values.matiereId),
      enseignantId: Number(values.enseignantId),
    };
    await dispatch(actAddSeance(newSeance));
    if (ClasseId !== undefined) {
      dispatch(actGetemploiDeTemps(ClasseId));
    }
    toast({
      title: "Créneau ajouté",
      description: "Le créneau a été ajouté avec succès.",
      status: "success",
      duration: 3000,
      isClosable: true,
      position: "top-right",
    });
    }catch (error) {
      let errorMessage = "Une erreur inattendue s'est produite.";
      if (error && typeof error === 'object') {
        if ('response' in error && error.response && typeof error.response === 'object' && 'data' in error.response) {
          const responseData = error.response.data;
          if (responseData && typeof responseData === 'object' && 'message' in responseData) {
            errorMessage = String(responseData.message);
          } else if (typeof responseData === 'string') {
            errorMessage = responseData;
          }
        }
        else if ('message' in error && typeof error.message === 'string') {
          errorMessage = error.message;
        }
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      
      toast({
        title:  "Erreur ",
        description: errorMessage,
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top-right",
      });
    }
   
    onClose();
  }

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={CreneauSchema}
      onSubmit={handleSubmit}
    >
      {({ errors, touched, isSubmitting }) => (
        <Form>
          <VStack spacing={4} align="stretch">
            <HStack spacing={4}>
              <Field name="jour">
                {({ field }: any) => (
                  <FormControl isInvalid={!!errors.jour && !!touched.jour}>
                    <FormLabel>Jour</FormLabel>
                    <Select {...field} placeholder="Sélectionner un jour">
                      {jours.map((j) => (
                        <option key={j} value={j}>{j}</option>
                      ))}
                    </Select>
                    <FormErrorMessage>{errors.jour}</FormErrorMessage>
                  </FormControl>
                )}
              </Field>
            </HStack>
            <HStack spacing={4}>
              <Field name="heureDeDebut">
                {({ field }: any) => (
                  <FormControl isInvalid={!!errors.heureDeDebut && !!touched.heureDeDebut}>
                    <FormLabel>Heure de début</FormLabel>
                    <Select {...field} placeholder="Début">
                      {heures.map((h) => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </Select>
                    <FormErrorMessage>{errors.heureDeDebut}</FormErrorMessage>
                  </FormControl>
                )}
              </Field>
              <Field name="heureDeFin">
                {({ field }: any) => (
                  <FormControl isInvalid={!!errors.heureDeFin && !!touched.heureDeFin}>
                    <FormLabel>Heure de fin</FormLabel>
                    <Select {...field} placeholder="Fin">
                      {heures.map((h) => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </Select>
                    <FormErrorMessage>{errors.heureDeFin}</FormErrorMessage>
                  </FormControl>
                )}
              </Field>
            </HStack>
            <Field name="matiereId">
              {({ field }: any) => (
                <FormControl isInvalid={!!errors.matiereId && !!touched.matiereId}>
                  <FormLabel>Matière</FormLabel>
                  <Select {...field} placeholder="Sélectionner une matière">
                    {matieres.map((m) => (
                      <option key={m.id} value={m.id}>{m.nom}</option>
                    ))}
                  </Select>
                  <FormErrorMessage>{errors.matiereId}</FormErrorMessage>
                </FormControl>
              )}
            </Field>
            <Field name="enseignantId">
              {({ field }: any) => (
                <FormControl isInvalid={!!errors.enseignantId && !!touched.enseignantId}>
                  <FormLabel>Enseignant</FormLabel>
                  <Select {...field} placeholder="Sélectionner un enseignant">
                    {enseignants.map((e) => (
                      <option key={e.id} value={e.id}>{e.nom} {e.prenom}</option>
                    ))}
                  </Select>
                  <FormErrorMessage>{errors.enseignantId}</FormErrorMessage>
                </FormControl>
              )}
            </Field>
            <Field name="salle">
              {({ field }: any) => (
                <FormControl isInvalid={!!errors.salle && !!touched.salle}>
                  <FormLabel>Salle</FormLabel>
                  <Input {...field} placeholder="ex: Salle 101" />
                  <FormErrorMessage>{errors.salle}</FormErrorMessage>
                </FormControl>
              )}
            </Field>
            <HStack spacing={3} w="full" justify="flex-end" pt={4}>
              <Button variant="ghost" onClick={onClose} type="button">
                Annuler
              </Button>
              <Button type="submit" colorScheme="purple" isLoading={isSubmitting} loadingText="Ajout...">
                Ajouter
              </Button>
            </HStack>
          </VStack>
        </Form>
      )}
    </Formik>
  );
};

export default FormCreneau;