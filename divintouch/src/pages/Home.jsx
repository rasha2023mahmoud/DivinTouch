
import { Lottie } from "lottie-react";
import loadingAnimation from "@/assets/lottieHandler/loading.json";
// components 
import MainBanner from "@/components/Home/mainBanner/MainBanner";
const IconsHeader = lazy(() => import("@/components/Home/IconsHeader/IconsHeader"));
const ProductCard = lazy(() => import("@/components/Home/ProductCard/ProductCard"));
const TextSlider = lazy(() => import("@/components/Home/TextSlider/TextSlider"));
const ChooseLook = lazy(() => import("@/components/Home/ChooseLook/ChooseLook"));
const Craft = lazy(() => import("@/components/Home/Craft/Craft"));
const ReviwesClient = lazy(() => import("@/components/Home/ReviwesClient/ReviwesClient"));
const FollowUs = lazy(() => import("@/components/Home/FollowUs/FollowUs"));
// performance
import IconsHeaderSkeleton from "@/components/Skeleton/IconsHeaderSkeleton";
import ProductCardSwiper from "@/components/Skeleton/ProductCardSwiper";
import ChooseLookSkeleton from "@/components/Skeleton/ChooseLookSkeleton";
import CraftSkeleton from "@/components/Skeleton/CraftSkeleton";
import ClientReviweSkeleton from "@/components/Skeleton/ClientReviweSkeleton";
import FollowUsSkeleton from "@/components/Skeleton/FollowUsSkeleton";
import { lazy, Suspense, useEffect, useState } from 'react';
import { useInView } from "@/hooks/useInView";
// api 
import { useDispatch, useSelector } from "react-redux";
import { getHomeContent } from "@/store/slices/homeSlice";
// lottie handler
function LottieHandler({ children }) {
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        const timeoutId = window.setTimeout(() => setIsLoading(false), 2000);
        return () => window.clearTimeout(timeoutId);
    }, []);

    if (!isLoading) return children;

    return (
        <div
            role="status"
            style={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <Lottie
                src={loadingAnimation}
                autoplay
                loop
                style={{ width: 400, height: 400 }}
            />
            <p style={{ fontSize: "24px", color: "var(--theme_color)", fontWeight: "400" }}>Loading please wait</p>
        </div>
    );
}
// performance 
function LazySection({ children, fallback, minHeight = 100 }) {
    const [ref, inView] = useInView();
    return (
        <div ref={ref} style={{ minHeight }}>   {/* minHeight يمنع الـ CLS */}
            {inView && (
                <Suspense fallback={fallback ?? <div style={{ minHeight }} />}>
                    {children}
                </Suspense>
            )}
        </div>
    );
}

export default function Home() {
    const dispatch = useDispatch();
    const { status, error } = useSelector((state) => state.home);
    useEffect(() => {
        if (status === 'idle') {
            dispatch(getHomeContent())
        }
    }, [status, dispatch]);
    if (status === 'failed') return <p>{error}</p>
    return (
        <LottieHandler>
            <div style={{
                display: "flex",
                flexDirection: "column",
                overflow: "hidden"
            }}>
                <MainBanner />
                <LazySection fallback={<IconsHeaderSkeleton />}><IconsHeader /></LazySection>
                <LazySection fallback={<ProductCardSwiper />}><ProductCard /></LazySection>
                <LazySection><TextSlider /></LazySection>
                <LazySection fallback={<ChooseLookSkeleton />}><ChooseLook /></LazySection>
                <LazySection fallback={<CraftSkeleton />}><Craft /></LazySection>
                <LazySection fallback={<ClientReviweSkeleton />}> <ReviwesClient /></LazySection>
                <LazySection fallback={<FollowUsSkeleton />}><FollowUs /></LazySection>
            </div >
        </LottieHandler>
    )
}
