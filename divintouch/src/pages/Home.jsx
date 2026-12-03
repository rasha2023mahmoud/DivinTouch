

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
import { lazy, Suspense, useEffect, useRef } from 'react';
import { useInView } from "@/hooks/useInView";
// api 
import { useDispatch, useSelector } from "react-redux";
import { getHomeContent } from "@/store/slices/homeSlice";
import Heading from "@/components/Shared/Heading/Heading";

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
    const home = useSelector((state) => state.home);
    const { status } = home;
    const requestStarted = useRef(false);

    const hasHomeData = [
        home.heroBanner,
        home.categories,
        home.productDetails,
        home.chooseYourLook,
        home.discoverOurCraft,
        home.discoverReviwes,
        home.followUs,
    ].some((items) => Array.isArray(items) && items.length > 0);

    useEffect(() => {
        if (!requestStarted.current && (status !== "succeeded" || !hasHomeData)) {
            requestStarted.current = true;
            dispatch(getHomeContent())
        }
    }, [status, hasHomeData, dispatch]);

    if (status === "loading" || status === "failed" || !hasHomeData) {
        return (
            <div style={{
                minHeight: "100vh",
                width: "100%",
                maxWidth: "100%",
                overflowX: "hidden",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
            }}>
                <Heading HeaderText="Stay tuned for what's coming next with DivinTouch." />
            </div>
        );
    }
    return (
        // <LottieHandler>
        <div style={{
            width: "100%",
            maxWidth: "100%",
            display: "flex",
            flexDirection: "column",
            overflowX: "hidden",
            boxSizing: "border-box"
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
        // </LottieHandler>
    )
}
