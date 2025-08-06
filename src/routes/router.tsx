import {createBrowserRouter, Navigate, Outlet, type RouteObject} from "react-router-dom";
import {App} from "../App.tsx";
import {Error404} from "../components/pages/Error404.tsx";
import {Adidas} from "../components/pages/Adidas.tsx";
import {Abibas} from "../components/pages/Abibas.tsx";
import {Prices} from "../components/pages/Prices.tsx";
import {Puma} from "../components/pages/Puma.tsx";
import {Model} from "../components/pages/Model.tsx";
import {ProtectedPage} from "../components/pages/ProtectedPage.tsx";
import {Login} from "../components/pages/Login.tsx";

export const PATH = {
    ADIDAS: '/adidas',
    PUMA: '/puma',
    ABIBAS: '/abibas',
    PRICES: '/prices',
    MODEL: '/:model/:id',
    PROTECTED_PAGE: '/protectedPage',
    ERROR: '/error',
    LOGIN: '/login',
} as const


const publicRoutes: RouteObject[] = [
    {
        index: true,  // Главная страница
        element: <Adidas/>,
    },
    {
        path: PATH.ADIDAS,
        element: <Adidas/>,
    },
    {
        path: PATH.PUMA,
        element: <Puma/>,
    },
    {
        path: PATH.ABIBAS,
        element: <Abibas/>,
    },
    {
        path: PATH.PRICES,
        element: <Prices/>,
    },
    {
        path: PATH.MODEL,
        element: <Model/>,
    },
    {
        path: PATH.ERROR,
        element: <Error404/>,
    },
    {
        path: PATH.LOGIN,
        element: <Login/>
    }


]
const privateRoutes: RouteObject[] = [
    {
        path: PATH.PROTECTED_PAGE,
        element: <ProtectedPage/>
    }
]

export const PrivateRoutes = () => {
    const isAuth = false
    return isAuth ? <Outlet/>:<Navigate to={PATH.LOGIN}></Navigate>

};

export const router = createBrowserRouter([
    {
    path: "/",
    element: <App/>,
    errorElement: <Navigate to={PATH.ERROR}/>,
    children:[
        {
            element: <PrivateRoutes/>,
            children: privateRoutes

        },
        ...publicRoutes,
    ]
}
]);
