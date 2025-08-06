import { Button, Checkbox, FormControl, FormErrorMessage, FormLabel, Grid, GridItem, HStack, Input, Text, VStack, Box, useToast } from "@chakra-ui/react";
import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import type { Tteacher } from "../../types/teacher.type";
import { useState } from "react";
import { useAppDispatch } from "../../store/hooks";
import { updateEnseignants } from "../../services/updateEnseignants";
import actGetenseignants from "../../store/enseignants/act/actGetEnseignants";
import actAddEnseignants from "../../store/enseignants/act/actAddEnseignants";

const subjects = [
  "Mathématiques", "Français", "Anglais", "Histoire", "Géographie", "Sciences", "Physique", "Chimie", "SVT", "EPS", "Technologie", "Arts", "Musique", "Philosophie"
];

const EnseignantSchema = Yup.object({
  prenom: Yup.string().required("Le prénom est requis"),
  nom: Yup.string().required("Le nom est requis"),
  email: Yup.string().email("Email invalide").required("L'email est requis"),
  specialite: Yup.string().required("Sélectionnez au moins une matière"),
});

interface FormEnseignantsProps {
  onClose: () => void;
  editingData?: Tteacher;
}

const FormEnseignants = ({ onClose, editingData }: FormEnseignantsProps) => {
  console.log(editingData)
  const toast = useToast();
  const dispatch = useAppDispatch();
  const getSelectedSubjects = (specialite?: string): string[] => {
    return specialite ? specialite.split(',').map(s => s.trim()) : [];
  };
  const formatSpecialiteString = (subjects: string[]): string => {
    return subjects.join(', ');
  };

  let initialValues: Tteacher = {
    nom: editingData?.nom || "",
    prenom: editingData?.prenom || "",
    email: editingData?.email || "",
    specialite: editingData?.specialite || "",
  };
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(
    getSelectedSubjects(initialValues.specialite)
  );

  const handleSubmit = async (values: typeof initialValues) => {
    const finalValues = {
      ...values,
      specialite: formatSpecialiteString(selectedSubjects),
      role:"enseignant"
    };
    try{
      if (editingData && editingData.id !== undefined) {
       
        await updateEnseignants(editingData.id,finalValues)
        dispatch(actGetenseignants())
        toast({
            title: "enseignants modifiée avec succès.",
            description: "L'enseignants a été mise à jour avec succès.",
            status: "success",
            duration: 1000,
            isClosable: true,
            position: "top-right",
          });

    }else{
        
      
        await dispatch(actAddEnseignants(finalValues)).unwrap()
        dispatch(actGetenseignants());
        toast({
            title: "enseignants  créée avec succès.",
            description: "L'enseignants a été ajoutée avec succès.",
            status: "success",
            duration: 1000,
            isClosable: true,
            position: "top-right",
          });
    }

    }catch(error) {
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
  };

  return (
    <Formik<Tteacher>
      initialValues={initialValues}
      validationSchema={EnseignantSchema}
      onSubmit={handleSubmit}
    >
      {({ errors, touched, setFieldValue, isSubmitting }) => (
        <Form>
          <VStack spacing={4} align="stretch">
            <HStack spacing={4} w="full">
              <Field name="prenom">
                {({ field }: any) => (
                  <FormControl isInvalid={!!errors.prenom && !!touched.prenom}>
                    <FormLabel>Prénom</FormLabel>
                    <Input {...field} placeholder="Prénom" />
                    <FormErrorMessage>{errors.prenom}</FormErrorMessage>
                  </FormControl>
                )}
              </Field>
              <Field name="nom">
                {({ field }: any) => (
                  <FormControl isInvalid={!!errors.nom && !!touched.nom}>
                    <FormLabel>Nom</FormLabel>
                    <Input {...field} placeholder="Nom" />
                    <FormErrorMessage>{errors.nom}</FormErrorMessage>
                  </FormControl>
                )}
              </Field>
            </HStack>
            <Field name="email">
              {({ field }: any) => (
                <FormControl isInvalid={!!errors.email && !!touched.email}>
                  <FormLabel>Email</FormLabel>
                  <Input {...field} placeholder="Email" type="email" />
                  <FormErrorMessage>{errors.email}</FormErrorMessage>
                </FormControl>
              )}
            </Field>
            <Box>
              <Text fontWeight="bold" mb={2}>Matières enseignées</Text>
              <FormControl isInvalid={!!errors.specialite && !!touched.specialite}>
                <Grid templateColumns={{ base: "1fr 1fr", md: "1fr 1fr 1fr 1fr" }} gap={2} maxH="160px" overflowY="auto" borderRadius="md" border="1px solid #eee" p={3} mb={2}>
                  {subjects.map((subject) => (
                    <GridItem key={subject}>
                      <Checkbox
                        colorScheme="purple"
                        isChecked={selectedSubjects.includes(subject)}
                        onChange={() => {
                          let newSelectedSubjects: string[];
                          if (selectedSubjects.includes(subject)) {
                            newSelectedSubjects = selectedSubjects.filter((s) => s !== subject);
                          } else {
                            newSelectedSubjects = [...selectedSubjects, subject];
                          }
                          setSelectedSubjects(newSelectedSubjects);
                          setFieldValue("specialite", formatSpecialiteString(newSelectedSubjects));
                        }}
                      >
                        {subject}
                      </Checkbox>
                    </GridItem>
                  ))}
                </Grid>
                <FormErrorMessage>{errors.specialite as string}</FormErrorMessage>
              </FormControl>
            </Box>

            <HStack spacing={3} w="full" justify="flex-end" pt={4}>
              <Button variant="ghost" onClick={onClose} type="button">
                Annuler
              </Button>
              <Button type="submit" colorScheme="purple" isLoading={isSubmitting} loadingText={editingData ? "Modification..." : "Ajout..."}>
                {editingData ? "Modifier" : "Ajouter"}
              </Button>
            </HStack>
          </VStack>
        </Form>
      )}
    </Formik>
  );
};

export default FormEnseignants;