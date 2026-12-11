import styles from "./chooseLook.module.css";
const { chooseLookContainer, chooseLookCards } = styles;
import { Col, Row } from "react-bootstrap";
// components
import Heading from "@/components/Shared/Heading/Heading";
import LookDetails from "./LookDetails";
// api 
import { useSelector } from "react-redux";

export default function ChooseLook() {
    const chooseYourLook = useSelector((state) => state.home.chooseYourLook);
    return (
        <section className={chooseLookContainer}>
            <Heading HeaderText="Choose Your Look" />
            <Row className={`${chooseLookCards} g-4`}>
                {chooseYourLook.map((item) => (
                    <Col key={item.id} xs={12} md={6} lg={4}>
                        <LookDetails
                            lookImg={item.img}
                            lookTitle={item.title}
                            lookDescription={item.descriptionProduct}
                            btnText={item.catBtn}
                            categoryPrefix={item.cat_prefix}
                        />
                    </Col>
                ))}
            </Row>
        </section>
    )
}
