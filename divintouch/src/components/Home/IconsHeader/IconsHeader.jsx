import styles from "./iconsHeader.module.css";
import { Row } from "react-bootstrap";
const { iconsHeadContainer } = styles;
// images
import alcohol from "@/assets/iconImages/alcohol-free.svg";
import cruelty from "@/assets/iconImages/cruelty-free.svg";
import fragrance from "@/assets/iconImages/fragrance-free.svg";
import hypo from "@/assets/iconImages/hypoallergenic.svg";
import comedogenic from "@/assets/iconImages/non-comedogenic.svg";
import paraben from "@/assets/iconImages/paraben-free.svg";
import vegan from "@/assets/iconImages/vegan.svg";
// component
import ReusableIconHead from "./ReusableIconHead";
export default function IconsHeader() {
    return (
        <div className={iconsHeadContainer}>
            <Row className={`${styles.iconsBox} row-cols-2 row-cols-md-4 row-cols-lg-7 g-4 text-center`}>
                <ReusableIconHead imgSrc={alcohol} iconText="Alcohol-free" />
                <ReusableIconHead imgSrc={cruelty} iconText="Cruelty-free" />
                <ReusableIconHead imgSrc={fragrance} iconText="No synthetic fragrances" />
                <ReusableIconHead imgSrc={hypo} iconText="Hypoallergenic" />
                <ReusableIconHead imgSrc={comedogenic} iconText="Non-comedogenic" />
                <ReusableIconHead imgSrc={paraben} iconText="Paraben-free" />
                <ReusableIconHead imgSrc={vegan} iconText="Vegan" />
            </Row>
        </div>
    )
}
