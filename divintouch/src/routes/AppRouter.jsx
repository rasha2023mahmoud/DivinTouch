import { Lottie } from "lottie-react";
import { createBrowserRouter, RouterProvider, useLocation } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { useEffect, useRef, useState } from "react";
// components
import MainLayOut from "@/layout/mainLayout/MainLayOut";
const Home = lazy(() => import("@/pages/Home"));
const AboutUs = lazy(() => import("@/pages/AboutUs"));
const Error = lazy(() => import("@/pages/Error"));
const ShopCategories = lazy(() => import("@/pages/ShopCategoriesPage/ShopCategories"));
const ProductPageDetails = lazy(() => import("@/components/ProductDetailsPage/ProductPageDetails"));
const RegisterPage = lazy(() => import("@/pages/RegisterPage"));
const LoginPage = lazy(() => import("@/pages/LoginPage"));
const WishListPage = lazy(() => import("@/pages/WishListPage"))
import ProductDetaislsSkeleton from "@/components/Skeleton/ProductDetaislsSkeleton";
import RegisterFormSkeleton from "@/components/Skeleton/RegisterFormSkeleton";
import loadingAnimation from "@/assets/lottieHandler/loading.json";
import LoginFormSkeleton from "@/components/Skeleton/LoginFormSkeleton";
import WishListSkeleton from "@/components/Skeleton/WishListSkeleton";
// protectedRouter
import ProtectedRouter from "@/components/ProtectedRouter";

function LottieHandler() {
    return (
        <div
            role="status"
            style={{
                position: "fixed",
                inset: 0,
                zIndex: 2000,
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "var(--bs-secondary-bg-subtle)",
            }}
        >
            <Lottie
                src={loadingAnimation}
                autoplay
                loop
                style={{ width: "min(400px, 80vw)", height: "min(400px, 80vw)" }}
            />
            <p style={{ fontSize: "24px", color: "var(--theme_color)", fontWeight: "400" }}>
                Loading please wait
            </p>
        </div>
    );
}
// animation loading between pages
function NavigationStateHandler() {
    const location = useLocation();
    const previousLocationKey = useRef(location.key);
    const [showNavigationLoader, setShowNavigationLoader] = useState(false);

    useEffect(() => {
        if (location.key === previousLocationKey.current) {
            return undefined;
        }

        previousLocationKey.current = location.key;
        const showTimeoutId = window.setTimeout(() => {
            setShowNavigationLoader(true);
        }, 0);
        const hideTimeoutId = window.setTimeout(() => {
            setShowNavigationLoader(false);
        }, 2000);

        return () => {
            window.clearTimeout(showTimeoutId);
            window.clearTimeout(hideTimeoutId);
        };
    }, [location.key]);

    return (
        <>
            {showNavigationLoader && <LottieHandler />}
            <MainLayOut />
        </>
    );
}

const router = createBrowserRouter([
    {
        path: "/",
        element: <NavigationStateHandler />,
        errorElement: <Error />,
        children: [
            {
                index: true,
                element: (
                    <Home />
                ),
            },
            {
                path: "/about-us",
                element: <AboutUs />
            },
            {
                path: "register",
                element: (
                    <Suspense fallback={<RegisterFormSkeleton />}>
                        <RegisterPage />
                    </Suspense>
                )
            },
            {
                path: "logIn",
                element: (
                    <Suspense fallback={<LoginFormSkeleton />}>
                        <LoginPage />
                    </Suspense>
                )
            },
            {
                path: "shop-categories",
                element: <ShopCategories />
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
            },
            {
                path: "/product/:productId",
                element: (
                    <Suspense fallback={<ProductDetaislsSkeleton />}>
                        <ProductPageDetails />
                    </Suspense>
                )
            },
            {
                path: "wishList",
                element: (
                    <ProtectedRouter>
                        <Suspense fallback={<WishListSkeleton />}>
                            <WishListPage />
                        </Suspense>
                    </ProtectedRouter>
                )
            }

        ]
    }
])
const AppRouter = () => {
    return (
        <Suspense fallback={<LottieHandler />}>
            <RouterProvider router={router} />
        </Suspense>
    );
}

export default AppRouter