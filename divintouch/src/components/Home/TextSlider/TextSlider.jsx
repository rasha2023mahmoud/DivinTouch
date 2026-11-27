
import { useEffect, useState } from "react";
import CurvedLoop from './CurvedLoop';
import styles from "./textSlider.module.css";
const { textSlider } = styles;

const getResponsiveFontSize = () => {
    if (window.innerWidth <= 320) return 90;
    if (window.innerWidth <= 420) return 84;
    return 30;
};

export default function TextSlider() {
    const [fontSize, setFontSize] = useState(getResponsiveFontSize);

    useEffect(() => {
        const updateFontSize = () => setFontSize(getResponsiveFontSize());
        window.addEventListener("resize", updateFontSize);
        return () => window.removeEventListener("resize", updateFontSize);
    }, []);

    return (
        <div className={textSlider}>
            <CurvedLoop
                marqueeText="Good for you and the planet, naturally beautiful. ✦"
                shape="line"
                speed={2}
                curveAmount={400}
                direction="left"
                fontSize={fontSize}
                fontWeight={500}
                letterSpacing={0}
                separator="✦"
                outline={false}
                scrollBoost={0}
                edgeFade={0.35}
                interactive
                pauseOnHover
            />
        </div>


    )
}
