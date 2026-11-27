import styles from "./iconsHeader.module.css";
import { Col } from "react-bootstrap";
const { iconsHead, svgText, insideBox } = styles;
export default function ReusableIconHead({ imgSrc, iconText }) {
    return (
        <Col className={insideBox}>
            <img
                loading="lazy"
                decoding="async"
                className={iconsHead} src={imgSrc} alt={iconText} />
            <span className={svgText}>{iconText}</span>
        </Col>
    )
}
