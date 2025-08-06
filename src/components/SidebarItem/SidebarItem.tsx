import {
    Box,
    Flex,
    Text,
    useColorModeValue,
} from "@chakra-ui/react"
import type { ReactNode } from "react"
import { NavLink } from "react-router-dom"

interface SidebarItemProps {
    icon: ReactNode
    label: string
    to: string
}

const SidebarItem = ({ icon, label, to }: SidebarItemProps) => {
    return (
        <NavLink
            to={to}
            style={{ textDecoration: "none" }}
        >
            {({ isActive }) => {
                const bgColor = useColorModeValue(isActive ? "purple.100" : "transparent", isActive ? "purple.900" : "transparent")
                const textColor = useColorModeValue(isActive ? "purple.600" : "gray.600", isActive ? "purple.200" : "gray.400")
                return (
                    <Flex
                        align="center"
                        p={3}
                        mx={2}
                        borderRadius="lg"
                        bg={bgColor}
                        color={textColor}
                        cursor="pointer"
                        _hover={{ bg: useColorModeValue("gray.100", "gray.700") }}
                        transition="all 0.2s"
                    >
                        <Box mr={3}>{icon}</Box>
                        <Text fontSize="sm" fontWeight={isActive ? "semibold" : "medium"}>
                            {label}
                        </Text>
                    </Flex>
                )
            }}
        </NavLink>
    )
}
export default SidebarItem ; 