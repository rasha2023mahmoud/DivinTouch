import styles from "./craft.module.css";
const { craftDetails, textSide, craftBanner } = styles;
import FoldText from './Animation/FoldText';
export default function CraftDetails({ craftTitle, craftDescription, craftImg }) {
    return (
        <div className={craftDetails}>
            <div className={textSide}>
                <FoldText
                    text={craftTitle}
                    foldStyle="blinds"
                    splitBy="word"
                    hinge="top"
                    trigger="scroll"
                    foldAngle={92}
                    duration={0.4}
                    stagger={0.025}
                    staggerFrom="start"
                    ease="power3.out"
                    perspective={700}
                    creaseShading={0.55}
                    fontSize={25}
                    fontWeight={500}
                    color="#000000"
                />
                <FoldText
                    text={craftDescription}
                    foldStyle="blinds"
                    splitBy="word"
                    hinge="top"
                    trigger="scroll"
                    foldAngle={92}
                    duration={0.4}
                    stagger={0.025}
                    staggerFrom="start"
                    ease="power3.out"
                    perspective={700}
                    creaseShading={0.55}
                    fontSize={16}
                    fontWeight={400}
                    color="#00000080"
                />
            </div>
            <div className={craftBanner}>
                <img
                    loading="lazy"
                    decoding="async"
                    src={craftImg} alt="craft-img" />
            </div>
        </div>
    )
}
