import { Box, Text } from "@chakra-ui/react"

interface DayCardProps {
    day: string;
    color?: string;
}

const DayCard = ({ day, color = "purple.700" }: DayCardProps) => {
    return (
        <Box
            bg="purple.50"
            p={3}
            borderRadius="md"
            textAlign="center"
            mb={4}
            border="1px"
            borderColor="purple.100"
        >
            <Text fontSize="md" fontWeight="bold" color={color}>
                {day}
            </Text>
        </Box>
    )
}
export default DayCard 