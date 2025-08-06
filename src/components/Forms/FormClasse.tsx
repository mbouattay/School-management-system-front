import { Button, FormControl, FormErrorMessage, FormLabel, HStack, Input, Select, VStack, useToast } from "@chakra-ui/react";
import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { useAppDispatch} from "../../store/hooks";
import actAddClasses from "../../store/classes/act/actAddClasses";
import actGetClasses from "../../store/classes/act/actGetClasses";
import type { TClasses } from "../../types/Classes.type";
import { updateClasse } from "../../services/updateClasse";
const niveaux = ["6ème", "5ème", "4ème", "3ème"];
const ClasseSchema = Yup.object({
  nom: Yup.string().required("Le nom de la classe est requis"),
  niveau: Yup.string().required("Le niveau est requis"),
  capacite_max: Yup.number().typeError("Entrez un nombre valide").required("La capacité maximale est requise").min(1, "Minimum 1 élève"),

});


interface FormClasseProps {
  onClose: () => void;
  editingData?: TClasses; 
}

const FormClasse = ({ onClose, editingData }: FormClasseProps) => {
   const dispatch = useAppDispatch();
    console.log(editingData);
   const toast = useToast();
   const initialValues = {
    nom: editingData?.nom || "",
    niveau: editingData?.niveau || "",
    capacite_max: editingData?.capacite_max ? String(editingData.capacite_max) : "",
  };
  console.log(editingData?.id)

  const handleSubmit = async (values: typeof initialValues) => {
    console.log("values",values);
    try {
      if (editingData && editingData.id !== undefined) {
        await updateClasse(editingData.id,{...values,capacite_max:Number(values.capacite_max)})
        dispatch(actGetClasses());
        toast({
          title: "Classe modifiée avec succès.",
          description: "La classe a été mise à jour avec succès.",
          status: "success",
          duration: 1000,
          isClosable: true,
          position: "top-right",
        });
      } else {
        await dispatch(actAddClasses({
          ...values,
          capacite_max: Number(values.capacite_max)
        })).unwrap();
        dispatch(actGetClasses());
        toast({
          title: "Classe créée avec succès.",
          description: "La classe a été ajoutée avec succès.",
          status: "success",
          duration: 1000,
          isClosable: true,
          position: "top-right",
        });
      }
      onClose();
      
    } catch (error) {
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
        title: editingData ? "Erreur lors de la modification de la classe." : "Erreur lors de la création de la classe.",
        description: errorMessage,
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top-right",
      });
    }
    console.log(values);
  };
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={ClasseSchema}
      onSubmit={handleSubmit}
    >
      {({ errors, touched}) => (
        <Form>
          <VStack spacing={4} align="stretch">
            <Field name="nom">
              {({ field }: any) => (
                <FormControl isInvalid={!!errors.nom && !!touched.nom}>
                  <FormLabel>Nom de la classe</FormLabel>
                  <Input {...field} placeholder="ex: 6ème A" />
                  <FormErrorMessage>{errors.nom}</FormErrorMessage>
                </FormControl>
              )}
            </Field>
            <Field name="niveau">
              {({ field }: any) => (
                <FormControl isInvalid={!!errors.niveau && !!touched.niveau}>
                  <FormLabel>Niveau</FormLabel>
                  <Select {...field} placeholder="Sélectionner un niveau">
                    {niveaux.map((niveau) => (
                      <option key={niveau} value={niveau}>{niveau}</option>
                    ))}
                  </Select>
                  <FormErrorMessage>{errors.niveau}</FormErrorMessage>
                </FormControl>
              )}
            </Field>
            <Field name="capacite_max">
              {({ field }: any) => (
                <FormControl isInvalid={!!errors.capacite_max && !!touched.capacite_max}>
                  <FormLabel>Capacité maximale</FormLabel>
                  <Input {...field} placeholder="" type="number" min={1} />
                  <FormErrorMessage>{errors.capacite_max}</FormErrorMessage>
                </FormControl>
              )}
            </Field>
            <HStack spacing={3} w="full" justify="flex-end" pt={4}>
              <Button variant="ghost" onClick={onClose} type="button">
                Annuler
              </Button>
              <Button type="submit" colorScheme="purple" >
                Créer
              </Button>
            </HStack>
          </VStack>
        </Form>
      )}
    </Formik>
  );
};

export default FormClasse; 