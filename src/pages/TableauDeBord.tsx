import { Box, Container, SimpleGrid,Stat, StatLabel, StatNumber, StatHelpText, StatArrow, Heading, Text, VStack } from "@chakra-ui/react";
import { Users, BookOpen, Calendar, FileText } from "lucide-react";
const stats = [
  {
    label: "Élèves",
    value: 320,
    icon: <Users size={28} color="#6C63FF" />,
    change: 3.2,
    isIncrease: true,
  },
  {
    label: "Enseignants",
    value: 24,
    icon: <BookOpen size={28} color="#43A047" />,
    change: 1.1,
    isIncrease: false,
  },
  {
    label: "Classes",
    value: 12,
    icon: <Calendar size={28} color="#FBC02D" />,
    change: 0.5,
    isIncrease: true,
  },
  {
    label: "Notes",
    value: 1200,
    icon: <FileText size={28} color="#E57373" />,
    change: 2.8,
    isIncrease: true,
  },
];

const TableauDeBord = () => {
 
  return (
    <Box flex={1} p={6} bg="gray.50" minH="100vh">
      <Container maxW="full" p={0}>
        <Heading fontSize="2xl" mb={8} color="gray.800">Tableau de bord</Heading>
        {/* Statistiques principales */}
        <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} spacing={6} mb={10}>
          {stats.map((stat) => (
            <Stat
              key={stat.label}
              p={6}
              bg="white"
              borderRadius="lg"
              shadow="sm"
              display="flex"
              flexDirection="column"
              alignItems="flex-start"
              gap={3}
            >
              <Box>{stat.icon}</Box>
              <StatLabel color="gray.500">{stat.label}</StatLabel>
              <StatNumber color="gray.800">{stat.value}</StatNumber>
              <StatHelpText>
                <StatArrow type={stat.isIncrease ? "increase" : "decrease"} />
                {stat.change}%
              </StatHelpText>
            </Stat>
          ))}
        </SimpleGrid>
        {/* Sections récentes */}
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
          <Box bg="white" borderRadius="lg" shadow="sm" p={6}>
            <Heading fontSize="lg" mb={4} color="gray.700">Dernières classes créées</Heading>
            <VStack align="stretch" spacing={4}>
              <Box p={4} bg="gray.50" borderRadius="md">
                <Text fontWeight="bold">6ème A</Text>
                <Text fontSize="sm" color="gray.500">28 élèves</Text>
              </Box>
              <Box p={4} bg="gray.50" borderRadius="md">
                <Text fontWeight="bold">5ème B</Text>
                <Text fontSize="sm" color="gray.500">30 élèves</Text>
              </Box>
            </VStack>
          </Box>
          <Box bg="white" borderRadius="lg" shadow="sm" p={6}>
            <Heading fontSize="lg" mb={4} color="gray.700">Dernières matières ajoutées</Heading>
            <VStack align="stretch" spacing={4}>
              <Box p={4} bg="gray.50" borderRadius="md">
                <Text fontWeight="bold">Mathématiques</Text>
                <Text fontSize="sm" color="gray.500">Coefficient 4</Text>
              </Box>
              <Box p={4} bg="gray.50" borderRadius="md">
                <Text fontWeight="bold">Français</Text>
                <Text fontSize="sm" color="gray.500">Coefficient 4</Text>
              </Box>
            </VStack>
          </Box>
        </SimpleGrid>
      </Container>
    </Box>
  );
};
export default TableauDeBord;