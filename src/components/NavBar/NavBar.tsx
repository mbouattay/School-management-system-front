import { Avatar, Box, Divider, Flex, HStack, IconButton,Text,useColorModeValue } from "@chakra-ui/react";
import { Bell } from "lucide-react";
const NavBar = () => {
    return (
        <Flex
            h="70px"
            bg={useColorModeValue("white", "gray.800")}
            borderBottom="1px"
            borderColor={useColorModeValue("gray.200", "gray.700")}
            align="center"
            justify="flex-end"
            px={6}
        >
            <HStack spacing={4}>
                <IconButton aria-label="Notifications" icon={<Bell size={18} />} variant="ghost" position="relative">
                    <Box position="absolute" top={1} right={1} w={2} h={2} bg="red.500" borderRadius="full" />
                </IconButton>
                <Divider orientation="vertical" h={6} />
                <HStack>
                    <Avatar size="sm" />
                    <Box>
                        <Text fontSize="sm" fontWeight="semibold">
                            Admin
                        </Text>
                        <Text fontSize="xs" color="gray.500">
                            Administrateur
                        </Text>
                    </Box>
                </HStack>
            </HStack>
        </Flex>
    )
}
export default NavBar; 