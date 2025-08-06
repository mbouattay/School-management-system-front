import {
    Box,
    Flex,
    Text,
    useColorModeValue,
    VStack,
} from "@chakra-ui/react"
import {
    User,
    BarChart3,
    Users,
    GraduationCap,
    BookOpen,
    Calendar,
    FileText,
    ClipboardList,
} from "lucide-react"
import SidebarItemListe from "../SidebarItemListe/SidebarItemListe"
import type { SidebarItemType } from "../SidebarItemListe/SidebarItemListe"

const Sidebar = () => {
    const sidebarItems: SidebarItemType[] = [
        { icon: <BarChart3 size={18} />, label: "Tableau de bord", to: "/" },
        { icon: <Users size={18} />, label: "Étudiants", to: "/etudiants" },
        { icon: <User size={18} />, label: "Enseignants", to: "/enseignants" },
        { icon: <BookOpen size={18} />, label: "Classes", to: "/classes" },
        { icon: <FileText size={18} />, label: "Matières", to: "/matieres" },
        { icon: <Calendar size={18} />, label: "Emploi du temps", to: "/emploi-du-temps" },
        { icon: <ClipboardList size={18} />, label: "Notes", to: "/notes" },
        { icon: <FileText size={18} />, label: "Bulletins", to: "/bulletins" },
    ]

    return (
        <Box
            w="260px"
            bg={useColorModeValue("white", "gray.800")}
            borderRight="1px"
            borderColor={useColorModeValue("gray.200", "gray.700")}
            p={4}
        >
            {/* Logo */}
            <Flex align="center" mb={8}>
                <Box
                    w={10}
                    h={10}
                    bg="purple.500"
                    borderRadius="lg"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    mr={3}
                >
                    <GraduationCap color="white" size={20} />
                </Box>
                <Box>
                    <Text fontSize="lg" fontWeight="bold">
                        SchoolAdmin
                    </Text>
                    <Text fontSize="sm" color="gray.500">
                        Gestion Scolaire
                    </Text>
                </Box>
            </Flex>

            {/* Navigation */}
            <VStack spacing={1} align="stretch">
                <SidebarItemListe items={sidebarItems} />
            </VStack>
        </Box>
    );
}
export default Sidebar; 