import { Box, Flex, useColorModeValue } from "@chakra-ui/react";
import Sidebar from "../../components/Sidebar/Sidebar";
import NavBar from "../../components/NavBar/NavBar";
import { Outlet } from "react-router-dom";

const AdminLayout = () =>{
    return( <Flex h="100vh" bg={useColorModeValue("gray.50", "gray.900")}>
        <Sidebar/>
        <Flex flex={1} direction="column">
        {/* Header */}
        <NavBar/>
        {/* Page Content */}
        <Box flex={1} p={6}>
         <Outlet />
        </Box>
      </Flex>
    </Flex>) ; 
} 
export default AdminLayout ; 