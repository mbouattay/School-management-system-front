import { Box, Flex, Input, InputGroup, InputLeftElement, Text, useColorModeValue } from "@chakra-ui/react";
import { Search } from "lucide-react";
import type { ReactNode } from "react";
interface ListContainerProps {
    titleListe: string;
    children: ReactNode;
  } 
const ListContainer = ({ titleListe, children }: ListContainerProps) => {
    return (
        <Box
            bg={useColorModeValue("white", "gray.800")}
            borderRadius="lg"
            border="1px"
            borderColor={useColorModeValue("gray.200", "gray.700")}
            overflow="hidden"
        >
            {/* List Header */}
            <Flex
                justify="space-between"
                align="center"
                p={4}
                borderBottom="1px"
                borderColor={useColorModeValue("gray.200", "gray.700")}
            >
                <Text fontSize="lg" fontWeight="semibold">
                  {titleListe}
                </Text>
                <InputGroup maxW="300px" >
                    <InputLeftElement
                        pointerEvents="none"
                        top="50%"
                        transform="translateY(-50%)"
                        height="100%"
                        display="flex"
                        alignItems="center"
                    >
                        <Search size={20} color="gray" />
                    </InputLeftElement>
                    <Input
                        placeholder="Rechercher un étudiant..."
                        size="sm"
                        bg="gray.100"
                        borderRadius="full"
                        border="1px solid"
                        borderColor="gray.300"
                        _focus={{
                            borderColor: "purple.400",
                            boxShadow: "0 0 0 1.5px #9F7AEA"
                        }}
                    />
                </InputGroup>
            </Flex>

            {/* Table */}
                {children}
        </Box>
    )
}
export default ListContainer; 

