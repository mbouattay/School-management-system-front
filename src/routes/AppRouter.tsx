import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout/AdminLayout";
import Etudiants from "../pages/Etudiants";
import Enseignants from "../pages/Enseignants";
import Classes from "../pages/Classes";
import Matieres from "../pages/Matieres";
import EmploiDeTemps from "../pages/EmploiDeTemps";
import Note from "../pages/Note";
import TableauDeBord from "../pages/TableauDeBord";
import Bulletins from "../pages/Bulletins";
import LoginPage from "../pages/LoginPage";
import ProtectedRoute from "../components/Auth/ProtectedRoute";

const router = createBrowserRouter([
    {
        path :"/" , 
        element : (
            <ProtectedRoute>
                    <AdminLayout/>
            </ProtectedRoute>
            
        ),
        children:[
            {
                path: "/etudiants",
                element: (
                    <Etudiants />
                ),
              },
                {
                    path: "/enseignants",
                    element: (
                        <Enseignants />
                    ),
                },
                {
                    path: "/classes",
                    element: (
                        <Classes />
                    ),
                },
                {
                    path: "/matieres",
                    element: (
                        <Matieres />
                    ),
                },
                {
                    path: "/emploi-du-temps",
                    element: (
                        <EmploiDeTemps />
                    ),
                },{
                    path:"/notes",
                    element : (
                        <Note/>
                    )
                },{
                    path:"/",
                    element : (
                        <TableauDeBord/>
                    )
                },{
                    path:"/bulletins",
                    element : (
                        <Bulletins/>
                    )
                }

        ]
    },
    {
        path:"/login",
        element : (
            <LoginPage/>
        )
    }
])

const AppRouter=()=> {
    return <RouterProvider router={router} />
} ; 
export default AppRouter ; 