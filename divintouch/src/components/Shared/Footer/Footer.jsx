import styles from "./footer.module.css"
// icons
import { TiSocialFacebook } from "react-icons/ti";
import { TiSocialInstagram } from "react-icons/ti";
import { TiSocialLinkedin } from "react-icons/ti";
import { SlSocialPintarest } from "react-icons/sl";
import logo from "../../../assets/logo/logo.svg";
import { Button, Row, Col, Form } from "react-bootstrap"
const { footerContainer, footerText, rightContainer, iconsTitle,
    upperFooter, btnTheme, brandColumn, description, logoImage,
    footerColumn, footerHeading, footerButton, newsletterColumn,
    newsletterInput
} = styles;
export default function Footer() {
    return (
        <>
            <Row className={upperFooter}>
                <Col className={brandColumn}>
                    <img className={logoImage} src={logo} alt="divin-touch" />
                    <p className={description}>
                        This is a demo store. Unfortunately, DivineTouch isn't real, but these lovely packaging designs were done by the amazing Tina Victoria in collaboration with Switch Themes.
                    </p>
                </Col>
                <Col className={footerColumn}>
                    <h6 className={footerHeading}>Shop</h6>
                    <Button className={footerButton} variant="link">SkinCare</Button>
                    <Button className={footerButton} variant="link">MakeUp</Button>
                    <Button className={footerButton} variant="link">HairCare</Button>
                    <Button className={footerButton} variant="link">BodyCare</Button>
                    <Button className={footerButton} variant="link">ShopAll</Button>
                </Col>
                <Col className={footerColumn}>
                    <h6 className={footerHeading}>Quick Links</h6>
                    <Button className={footerButton} variant="link">AboutUs</Button>
                    <Button className={footerButton} variant="link">FAQ</Button>
                    <Button className={footerButton} variant="link">ContactUs</Button>
                    <Button className={footerButton} variant="link">StorPolicy</Button>
                    <Button className={footerButton} variant="link">Shipping & Returns</Button>
                </Col>
                <Col className={newsletterColumn}>
                    <h6 className={footerHeading}>Sign Up to Our Newsletter</h6>
                    <div className={newsletterInput}>
                        <Form.Control
                            type="text"
                            placeholder="Search"
                            className=" mr-sm-2"
                        />
                    </div>
                    <Button className={btnTheme}>Submit</Button>
                </Col>

            </Row>
            <div className={footerContainer}>
                <h3 className={footerText}>© 2026 by DivineTouch. Built by WebPlanex.</h3>
                <div className={rightContainer}>
                    <span className={iconsTitle}>Find us on</span>
                    <Button variant="light"> <TiSocialFacebook /></Button>
                    <Button variant="light"><TiSocialInstagram /></Button>
                    <Button variant="light"><TiSocialLinkedin /></Button>
                    <Button variant="light"> <SlSocialPintarest /></Button>
                </div>
            </div>
        </>
    )
}
