import { Button, FormControl, FormErrorMessage, FormLabel, HStack, Input, Select, useToast, VStack } from "@chakra-ui/react";
import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import type { TNotee } from "../../types/Note.type";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import actAddNote from "../../store/note/act/actAddNote";
import actGetNote from "../../store/note/act/actGetNote";
const typesNote = ["controlle", "devoir"];
const trimesterOptions = ["Premier trimestre", "Deuxième trimestre", "Troisième trimestre"];
const NoteSchema = Yup.object({
  etudiant: Yup.string().required("L'élève est requis"),
  matiere: Yup.string().required("La matière est requise"),
  type: Yup.string().required("Le type de note est requis"),
  trimester: Yup.string().required("La trimester est requise"),
  note: Yup.number().typeError("Entrez un nombre valide").required("La note est requise").min(0).max(20, "La note doit être entre 0 et 20"),
  coefficient: Yup.number().typeError("Entrez un nombre valide").required("Le coefficient est requis").min(1),
});
const initialValues: TNotee = {
  note: 0,
  coefficient: 0,
  type: "",
  trimester: "",
  matiere: 0,
  etudiant: 0
};
interface FormNoteProps {
  onClose: () => void
  idClasse?: number;
  idMatiere?: number;
}

const FormNote = ({onClose,idClasse,idMatiere}:FormNoteProps) => {
  const { etudiant } = useAppSelector((state) => state.etudaint);
  const { matieres } = useAppSelector((state) => state.matieres);
  const dispatch = useAppDispatch();
  const toast = useToast();
  const handleSubmit = async (values: typeof initialValues) => {
    const newNote = {
      note: Number(values.note),
      coefficient: Number(values.coefficient),
      type: values.type,
      trimester: values.trimester,
      matiereId: Number(values.matiere),
      etudiantId: Number(values.etudiant)
    }
    console.log(newNote)
    try{
      await dispatch(actAddNote(newNote)).unwrap()
      if (idMatiere && idClasse)
      dispatch(actGetNote({ matiereId:idMatiere,classeId: idClasse}));
    toast({
      title: "Note  créée avec succès.",
      description: "Le Note  a été ajoutée avec succès.",
      status: "success",
      duration: 1000,
      isClosable: true,
      position: "top-right",
    });
    onClose();

    }catch(error){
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
    

  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={NoteSchema}
      onSubmit={handleSubmit}
    >
      {({ errors, touched, isSubmitting }) => (
        <Form>
          <VStack spacing={4} align="stretch">
            <HStack spacing={4}>
              <Field name="etudiant">
                {({ field }: any) => (
                  <FormControl isInvalid={!!errors.etudiant && !!touched.etudiant}>
                    <FormLabel>Élève</FormLabel>
                    <Select {...field} placeholder="Sélectionner un élève">
                      {etudiant.map((el) => (
                        <option key={el.id} value={el.id}>{el.nom} {el.prenom}</option>
                      ))}
                    </Select>
                    <FormErrorMessage>{errors.etudiant}</FormErrorMessage>
                  </FormControl>
                )}
              </Field>
              <Field name="matiere">
                {({ field }: any) => (
                  <FormControl isInvalid={!!errors.matiere && !!touched.matiere}>
                    <FormLabel>Matière</FormLabel>
                    <Select {...field} placeholder="Sélectionner une matière">
                      {matieres.map((m) => (
                        <option key={m.id} value={m.id}>{m.nom}</option>
                      ))}
                    </Select>
                    <FormErrorMessage>{errors.matiere}</FormErrorMessage>
                  </FormControl>
                )}
              </Field>
            </HStack>
            <HStack spacing={4}>
              <Field name="type">
                {({ field }: any) => (
                  <FormControl isInvalid={!!errors.type && !!touched.type}>
                    <FormLabel>Type de note</FormLabel>
                    <Select {...field} placeholder="Type de note">
                      {typesNote.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </Select>
                    <FormErrorMessage>{errors.type}</FormErrorMessage>
                  </FormControl>
                )}
              </Field>
              <Field name="trimester">
                {({ field }: any) => (
                  <FormControl isInvalid={!!errors.trimester && !!touched.trimester}>
                    <FormLabel>trimester</FormLabel>
                    <Select {...field} placeholder="trimester">
                      {trimesterOptions.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </Select>
                    <FormErrorMessage>{errors.trimester}</FormErrorMessage>
                  </FormControl>
                )}
              </Field>
            </HStack>
            <HStack spacing={4}>
              <Field name="note">
                {({ field }: any) => (
                  <FormControl isInvalid={!!errors.note && !!touched.note}>
                    <FormLabel>Note</FormLabel>
                    <Input {...field} type="number" min={0} />
                    <FormErrorMessage>{errors.note}</FormErrorMessage>
                  </FormControl>
                )}
              </Field>

              <Field name="coefficient">
                {({ field }: any) => (
                  <FormControl isInvalid={!!errors.coefficient && !!touched.coefficient}>
                    <FormLabel>Coefficient</FormLabel>
                    <Input {...field} type="number" min={1} />
                    <FormErrorMessage>{errors.coefficient}</FormErrorMessage>
                  </FormControl>
                )}
              </Field>
            </HStack>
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

export default FormNote;