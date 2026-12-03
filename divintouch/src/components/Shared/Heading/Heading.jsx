import styles from "./heading.module.css";
import MaskedHeading from './MaskedHeading';
import { useEffect, useState } from "react";
import headingMedia from "@/assets/images/hero-girl-img.png";
const { headerContainer } = styles;

const getResponsiveFontSize = () => {
    if (window.innerWidth <= 320) return 90;
    if (window.innerWidth <= 420) return 84;
    return 30;
};
export default function Heading({ HeaderText }) {
    const [fontSize, setFontSize] = useState(getResponsiveFontSize);

    useEffect(() => {
        const updateFontSize = () => setFontSize(getResponsiveFontSize());
        window.addEventListener("resize", updateFontSize);
        return () => window.removeEventListener("resize", updateFontSize);
    }, []);

    return (
        <div className={`${headerContainer} text-center mb-5`}>
            <MaskedHeading
                text={HeaderText}
                mediaType="image"
                src={headingMedia}
                tint="var(--theme_color)"
                fillScale={1.5}
                fontSize={fontSize}
                parallax={36}
                reveal="rise"
                trigger="view"
                spotlight={false}
                spotlightRadius={180}
                outline={false}
                duration={0.85}
                stagger={0.055}
                drift={32}
                hoverZoom={0.04}
                align="center"
                brightness={1}
                saturation={1}
                grayscale={false}
                outlineWidth={1}
                weight={600}
                tracking={-0.03}
                lineHeight={1.06}
                textScale={0.095}
            />
        </div>
    )
}
