import { Button,FormControl, FormErrorMessage, FormLabel, HStack, Input, Text,VStack, Box, useToast } from "@chakra-ui/react";
import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import type { TMatiere } from "../../types/Matiere.type";
import { useAppDispatch } from "../../store/hooks";
import actAddMatieres from "../../store/matieres/act/actAddMatiere";
import actGetMatiere from "../../store/matieres/act/actGetMatiere";
import { updateMatiere } from "../../services/updateMatiere";
const colorOptions = [
  { value: "blue", label: "Bleu" },
  { value: "green", label: "Vert" },
  { value: "red", label: "Rouge" },
  { value: "yellow", label: "Jaune" },
  { value: "purple", label: "Violet" },
  { value: "pink", label: "Rose" },
  { value: "indigo", label: "Indigo" },
  { value: "orange", label: "Orange" },
];
const MatiereSchema = Yup.object({
  nom: Yup.string().required("Le nom de la matière est requis"),
  coefficient: Yup.number().typeError("Entrez un nombre valide").required("Le coefficient est requis").min(1, "Minimum 1"),
  color: Yup.string().required("La couleur est requise"),
});

interface FormMatiereProps {
  onClose: () => void
  editingData?: TMatiere; 
}


const FormMatiere = ({ onClose,editingData }: FormMatiereProps) => {
  const dispatch = useAppDispatch();
  const toast = useToast();
  const initialValues: TMatiere = {
    nom: editingData?.nom||"",
    coefficient: editingData?.coefficient||0,
    color: editingData?.color||"",
  };
  const handleSubmit = async (values: typeof initialValues) => {
    try{
      if (editingData && editingData.id !== undefined){
          await updateMatiere(editingData.id,values)
          dispatch(actGetMatiere())
          toast({
            title: "Matiere modifiée avec succès.",
            description: "La classe a été mise à jour avec succès.",
            status: "success",
            duration: 1000,
            isClosable: true,
            position: "top-right",
          });
      }else{
        await dispatch(actAddMatieres(values)).unwrap();
        dispatch(actGetMatiere()) 
        toast({
          title: "Matiere créée avec succès.",
          description: "La matiere a été ajoutée avec succès.",
          status: "success",
          duration: 1000,
          isClosable: true,
          position: "top-right",
        });

      }
      onClose();
     
      console.log(values);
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

   
  };

  return (
    <Formik<TMatiere>
      initialValues={initialValues}
      validationSchema={MatiereSchema}
      onSubmit={handleSubmit}
    >
      {({ values, errors, touched, setFieldValue, isSubmitting }) => (
        <Form>
          <VStack spacing={4} align="stretch">
            <Field name="nom">
              {({ field }: any) => (
                <FormControl isInvalid={!!errors.nom && !!touched.nom}>
                  <FormLabel>Nom de la matière</FormLabel>
                  <Input {...field} placeholder="ex: Mathématiques" />
                  <FormErrorMessage>{errors.nom}</FormErrorMessage>
                </FormControl>
              )}
            </Field>
            <Field name="coefficient">
              {({ field }: any) => (
                <FormControl isInvalid={!!errors.coefficient && !!touched.coefficient}>
                  <FormLabel>Coefficient</FormLabel>
                  <Input {...field} placeholder="" type="number" min={1} />
                  <FormErrorMessage>{errors.coefficient}</FormErrorMessage>
                </FormControl>
              )}
            </Field>
            <Box>
              <FormLabel>Couleur</FormLabel>
              <HStack spacing={3} mb={2}>
                {colorOptions.map((color) => (
                  <Box
                    key={color.value}
                    as="button"
                    type="button"
                    w={7}
                    h={7}
                    borderRadius="full"
                    border={values.color === color.value ? "3px solid #5555ff" : "2px solid #eee"}
                    bg={color.value + ".400"}
                    onClick={() => setFieldValue("color", color.value)}
                  />
                ))}
              </HStack>
              {errors.color && touched.color && (
                <Text color="red.500" fontSize="sm">{errors.color}</Text>
              )}
            </Box>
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
export default FormMatiere; 