import styles from "./chooseLook.module.css";
import { Button } from "react-bootstrap";
import { Link } from "react-router-dom";
const { lookCard, lookOverlay,
    upperOverlay, lowerOverlay, imgLook } = styles;
import MaskedHeading from './MaskedHeading';
import FoldText from '../Craft/Animation/FoldText';

export default function LookDetails({ lookImg, lookTitle, lookDescription, btnText, categoryPrefix }) {
    return (
        <div className={lookCard}>
            <img className={imgLook} src={lookImg} alt="look-images" />
            <div className={lookOverlay}>
                <div className={upperOverlay}>
                    <h5>
                        <FoldText
                            text={lookTitle}
                            foldStyle="blinds"
                            splitBy="word"
                            hinge="top"
                            trigger="scroll"
                            duration={0.35}
                            stagger={0.025}
                            fontSize={20}
                            fontWeight={600}
                            color="#000000"
                        />
                    </h5>
                    <MaskedHeading
                        text={lookDescription}
                        mediaType="video"
                        src="/reel.mp4"
                        poster="/reel-poster.jpg"
                        fillScale={1.3}
                        fontSize={16}
                        parallax={26}
                        reveal="fade"
                        trigger="view"
                        spotlight={false}
                        spotlightRadius={180}
                        outline={false}
                        duration={0.45}
                        stagger={0.025}
                        drift={18}
                        hoverZoom={0}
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
                <div className={lowerOverlay}>
                    <Button as={Link} to={`/shop-categories/${categoryPrefix}`} variant="dark">
                        <FoldText
                            text={btnText}
                            foldStyle="blinds"
                            splitBy="word"
                            hinge="top"
                            trigger="scroll"
                            duration={0.35}
                            stagger={0.025}
                            fontSize={16}
                            fontWeight={600}
                            color="inherit"
                        />
                    </Button>
                </div>
            </div>
        </div>
    )
}
