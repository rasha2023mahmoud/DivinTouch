
import { Link } from "react-router-dom";
import { Lottie } from "lottie-react";
import loadingAnimation from "@/assets/lottieHandler/404.json";
// { children }
function LottieHandler() {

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
            <Link
                style={{ fontSize: "18px", color: "var(--theme_color)", fontWeight: "bold" }}
                to="/" replace={true}>Looks like you have reached to non - Go to home page.</Link >
        </div >
    );
}

export default function Error() {


    return (
        <LottieHandler>
            <div style={{
                display: "flex",
                flexDirection: "column",
                overflow: "hidden"
            }}></div>

        </LottieHandler>

    )
}