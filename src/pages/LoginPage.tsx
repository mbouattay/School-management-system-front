import React from "react"
import { Formik, Form, Field, } from "formik"
import * as Yup from "yup"
import {
  Box,
  Button,
  Checkbox,
  Container,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  Input,
  InputGroup,
  InputLeftElement,
  InputRightElement,
  Link,
  Stack,
  Text,
  useColorModeValue,
  useToast,
} from "@chakra-ui/react"
import { Mail, Lock, Eye, EyeOff, GraduationCap } from "lucide-react";
import { useAppDispatch } from "../store/hooks";
import { useNavigate } from "react-router-dom";
import { actAuthLogin } from "../store/auth/authSlice";

interface LoginValues {
  email: string
  password: string
}

interface ApiError {
  error: string;
  message: string | string[];
  statusCode: number;
}

const LoginSchema = Yup.object().shape({
  email: Yup.string().email("Adresse email invalide").required("L'adresse email est requise"),
  password: Yup.string().required("Le mot de passe est requis"),
})

const LoginPage = () => {
  const [showPassword, setShowPassword] = React.useState(false)
  const bgColor = useColorModeValue("purple.50", "gray.900")
  const cardBgColor = useColorModeValue("white", "gray.800")
  const primaryColor = "purple.500"
  const dispatch = useAppDispatch();
  const toast = useToast();
  const navigate = useNavigate();

  const initialValues: LoginValues = {
    email: "",
    password: "",
  }

  
  const handleSubmit = async (values: LoginValues): Promise<void> => {
    try {
      await dispatch(actAuthLogin(values)).unwrap();
      navigate("/");
    } catch (error) {
      const typedError = error as ApiError;
      const errorMessage = Array.isArray(typedError.message) 
        ? typedError.message.join(', ') 
        : typedError.message || 'Une erreur est survenue lors de la connexion';
      
      toast({
        title: "Erreur de connexion",
        description: errorMessage,
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top-right",
      });
    }
  }

  return (
    <Box bg={bgColor} minH="100vh" py={10}>
      <Container maxW="lg">
        <Flex direction="column" alignItems="center" mb={8}>
          <Box bg="purple.500" p={4} borderRadius="xl" boxShadow="md" mb={4}>
            <GraduationCap color="white" size={40} />
          </Box>
          <Heading as="h1" size="xl" fontWeight="bold">
            SchoolAdmin
          </Heading>
          <Text color="gray.600">Système de Gestion Scolaire</Text>
        </Flex>

        <Box bg={cardBgColor} p={8} borderRadius="lg" boxShadow="lg" w="full">
          <Stack spacing={6} align="center" mb={8}>
            <Heading as="h2" size="lg">
              Connexion
            </Heading>
            <Text>Connectez-vous à votre compte</Text>
          </Stack>
          <Formik initialValues={initialValues} validationSchema={LoginSchema} onSubmit={handleSubmit}>
            {({ errors, touched, isSubmitting }) => (
              <Form>
                <Stack spacing={4}>
                  <FormControl isInvalid={!!(errors.email && touched.email)} id="email">
                    <FormLabel>Adresse email</FormLabel>
                    <InputGroup>
                      <InputLeftElement pointerEvents="none">
                        <Mail color="gray.400" />
                      </InputLeftElement>
                      <Field as={Input} name="email" type="email" placeholder="admin@school.com" />
                    </InputGroup>
                    {errors.email && touched.email && (
                      <Text color="red.500" fontSize="sm" mt={1}>
                        {errors.email}
                      </Text>
                    )}
                  </FormControl>

                  <FormControl isInvalid={!!(errors.password && touched.password)} id="password">
                    <FormLabel>Mot de passe</FormLabel>
                    <InputGroup>
                      <InputLeftElement pointerEvents="none">
                        <Lock color="gray.400" />
                      </InputLeftElement>
                      <Field
                        as={Input}
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                      />
                      <InputRightElement width="3rem">
                        <Button h="1.5rem" size="sm" variant="ghost" onClick={() => setShowPassword(!showPassword)}>
                          {showPassword ? <EyeOff color="gray.400" /> : <Eye color="gray.400" />}
                        </Button>
                      </InputRightElement>
                    </InputGroup>
                    {errors.password && touched.password && (
                      <Text color="red.500" fontSize="sm" mt={1}>
                        {errors.password}
                      </Text>
                    )}
                  </FormControl>

                  <Flex justify="space-between" align="center" w="full">
                    <Field as={Checkbox} name="rememberMe" colorScheme="purple" size="md">
                      Se souvenir de moi
                    </Field>
                    <Link color={primaryColor} href="#" fontSize="sm">
                      Mot de passe oublié ?
                    </Link>
                  </Flex>

                  <Button
                    type="submit"
                    bg={primaryColor}
                    color="white"
                    size="lg"
                    fontSize="md"
                    isLoading={isSubmitting}
                    _hover={{ bg: "purple.600" }}
                    w="full"
                  >
                    Se connecter
                  </Button>
                </Stack>
              </Form>
            )}
          </Formik>
          <Text mt={6} textAlign="center" fontSize="sm">
            Pas encore de compte ?{" "}
            <Link color={primaryColor} href="#" fontWeight="semibold">
              Créer un compte
            </Link>
          </Text>
        </Box>
      </Container>
    </Box>
  )
}

export default LoginPage