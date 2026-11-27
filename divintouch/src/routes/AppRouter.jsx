import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { lazy } from 'react';
// components
import MainLayOut from "@/layout/mainLayout/MainLayOut";
const Home = lazy(() => import("@/pages/Home"));
const AboutUs = lazy(() => import("@/pages/AboutUs"));
const Error = lazy(() => import("@/pages/Error"));
const ShopCategories = lazy(() => import("@/pages/ShopCategories"));
const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayOut />,
        errorElement: <Error />,
        children: [
            {
                index: true,
                element: (
                    //عشان الانيميشن يظهر بشكل افضل عملنا ليه شرط في ملف الهوم
                    // <SuspenseHandler>
                    <Home />
                    // </SuspenseHandler >
                ),
            },
            {
                path: "/about-us",
                element: <AboutUs />
            },
            {
                path: "shop-categories/:prefix",
                element: <ShopCategories />
                ,
                loader: ({ params }) => {
                    if (
                        typeof params.prefix !== "string" ||
                        !/^[a-z]+(?:-[a-z]+)*$/i.test(params.prefix)
                    ) {
                        throw new Response("Bad request", {
                            statusText: "Category not found",
                            status: 400
                        })
                    }
                    return true;
                }
            }

        ]
    }
])
const AppRouter = () => {
    return <RouterProvider router={router} />
}

export default AppRouter