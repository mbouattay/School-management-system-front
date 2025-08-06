import { Button, FormControl, FormErrorMessage, FormLabel, HStack, Input, Select, useToast, VStack } from "@chakra-ui/react";
import { Field, Form, Formik } from "formik";
import * as Yup from "yup"
import type { TStudent } from "../../types/Student.type";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { useEffect } from "react";
import actGetClasses from "../../store/classes/act/actGetClasses";
import actAddEtudaint from "../../store/etudiants/act/actAddEtudaint";
import actGetetudiant from "../../store/etudiants/act/actGetEtudaints";
import { updateEtudaint } from "../../services/updateEtudaint";

const studentValidationSchema = Yup.object({
    nom: Yup.string().required("Le prénom est requis"),
    prenom: Yup.string().required("Le nom est requis"),
    dateDeNaissance: Yup.date().required("La date de naissance est requise"),
    classe: Yup.number().required("La classe est requise"),
    email: Yup.string().email("Email invalide").required("L'email est requis"),
    matricule: Yup.string().required("La matricule  est requise")
})


const formatDateForInput = (date: Date | string | undefined): string => {
    if (!date) return "";
    const dateObj = new Date(date);
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

interface FormEtudiantsProps {
    onClose: () => void;
    editingData?: TStudent ;
}

const FormEtudiants = ({onClose,editingData}: FormEtudiantsProps)=>{
    const dispatch = useAppDispatch();
    const toast = useToast();
    const { records} = useAppSelector((state) => state.classes);
    useEffect(()=>{
        if(records.length===0){
            dispatch(actGetClasses())
        }
    },[])
    console.log(editingData)
    
    let initialValues: TStudent = {
        matricule: editingData?.matricule || "",
        nom: editingData?.nom || "",
        prenom: editingData?.prenom || "",
        dateDeNaissance: formatDateForInput(editingData?.dateDeNaissance) as any || "",
        email: editingData?.email || "",
        classe: editingData?.classe || 0
    };
 

    const handleStudent = async(values: typeof initialValues) => {
        const newStudent = {
            nom: values.nom,
            prenom:values.prenom,
            dateDeNaissance: values.dateDeNaissance,
            classeId : Number(values.classe),
            email: values.email,
            matricule : values.matricule,
            role:"etudiant"
        }
       
        try{
            if (editingData && editingData.id !== undefined) {
                console.log(newStudent)
                await updateEtudaint(editingData.id,newStudent)
                dispatch(actGetetudiant())
                toast({
                    title: "etudaint modifiée avec succès.",
                    description: "Le etudaint a été mise à jour avec succès.",
                    status: "success",
                    duration: 1000,
                    isClosable: true,
                    position: "top-right",
                  });

            }else{
                
                console.log(newStudent)
                await dispatch(actAddEtudaint(newStudent)).unwrap()
                dispatch(actGetetudiant());
                toast({
                    title: "etudaint  créée avec succès.",
                    description: "Le etudaint a été ajoutée avec succès.",
                    status: "success",
                    duration: 1000,
                    isClosable: true,
                    position: "top-right",
                  });
                  dispatch(actGetClasses())

            }

           
              onClose()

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
       
          
         
      
    }
    return(
        <Formik<TStudent>
                initialValues={initialValues}
                validationSchema={studentValidationSchema}
                onSubmit={handleStudent}
            >
                {({ errors, touched, isSubmitting }) => (
                    <Form>
                        <VStack spacing={4}>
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

                            <Field name="dateDeNaissance">
                                {({ field }: any) => (
                                    <FormControl isInvalid={!!errors.dateDeNaissance && !!touched.dateDeNaissance}>
                                        <FormLabel>Date de naissance</FormLabel>
                                        <Input {...field} type="date" />
                                        <FormErrorMessage>{errors.dateDeNaissance}</FormErrorMessage>
                                    </FormControl>
                                )}
                            </Field>
                            <Field name="matricule">
                                {({ field }: any) => (
                                    <FormControl isInvalid={!!errors.matricule && !!touched.matricule}>
                                        <FormLabel>matricule</FormLabel>
                                        <Input {...field} type="text" placeholder="matricule" />
                                        <FormErrorMessage>{errors.matricule}</FormErrorMessage>
                                    </FormControl>
                                )}
                            </Field>

                            <Field name="classe">
                                {({ field }: any) => (
                                    <FormControl isInvalid={!!errors.classe && !!touched.classe}>
                                        <FormLabel>Classe</FormLabel>
                                        <Select {...field} placeholder="Sélectionner une classe">
                                            {records.map((className) => (
                                                <option key={className.id} value={className.id}>
                                                    {className.nom}
                                                </option>
                                            ))}
                                        </Select>
                                        <FormErrorMessage>{errors.classe}</FormErrorMessage>
                                    </FormControl>
                                )}
                            </Field>

                            <Field name="email">
                                {({ field }: any) => (
                                    <FormControl isInvalid={!!errors.email && !!touched.email}>
                                        <FormLabel>Email</FormLabel>
                                        <Input {...field} type="email" placeholder="Email" />
                                        <FormErrorMessage>{errors.email}</FormErrorMessage>
                                    </FormControl>
                                )}
                            </Field>

                            <HStack spacing={3} w="full" justify="flex-end" pt={4}>
                                <Button variant="ghost" onClick={onClose}>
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
    )
}
export default  FormEtudiants ;