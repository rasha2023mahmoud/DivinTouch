
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import logo from "../../../assets/logo/logo.svg";
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import { NavLink } from "react-router-dom";
// style
import styles from "./navBar.module.css";
const { linkStyle,
    navBar,
    shopTitle,
    searchWrapper,
    searchInput,
    submitSearch,
    formClass,
    formRow,
    navBtns } = styles;
// icons
import { FaLongArrowAltRight } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { PiShoppingCartSimpleDuotone } from "react-icons/pi";
import { CgProfile } from "react-icons/cg";
import { CiSearch } from "react-icons/ci";


export default function NavBar() {
    return (
        <Navbar expand="lg" className={`${navBar} bg-body-tertiary`}>
            <Container>
                <Navbar.Brand as={NavLink} to="/">
                    <img src={logo} alt="logo" />
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link className={navBtns} as={NavLink} to="/">Home</Nav.Link>
                        <Nav.Link className={navBtns} as={NavLink} to="/about-us">About Us</Nav.Link>
                        <NavDropdown className={navBtns} title="Shop" id="basic-nav-dropdown">
                            <h3 className={shopTitle}>Shop Categories</h3>
                            <NavDropdown.Item as={NavLink} to="/shop-categories/SkinCare" className={linkStyle}>
                                Skin Care
                                <span><FaLongArrowAltRight /></span>
                            </NavDropdown.Item>
                            <NavDropdown.Item as={NavLink} to="/shop-categories/makeUp" className={linkStyle}>
                                Make Up
                                <span><FaLongArrowAltRight /></span>
                            </NavDropdown.Item>
                            <NavDropdown.Item as={NavLink} to="/shop-categories/hairCare" className={linkStyle}>
                                Hair Care
                                <span><FaLongArrowAltRight /></span>
                            </NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item as={NavLink} to="/shop-categories/bodyCare" className={linkStyle}>
                                Body Care
                                <span><FaLongArrowAltRight /></span>
                            </NavDropdown.Item>
                        </NavDropdown>
                        <Nav.Link className={navBtns} href="#home">Contact Us</Nav.Link>
                    </Nav>
                    <Form inline className={formClass}>
                        <Row className={formRow}>
                            <Col xs="auto">
                                <div className={searchWrapper}>
                                    <Form.Control
                                        type="text"
                                        placeholder="Search"
                                        className={searchInput}
                                    />
                                    <Button className={submitSearch} variant="light" type="submit"><CiSearch /></Button>
                                </div>
                            </Col>
                            <Col xs="auto">
                                <Button variant="light"><CiHeart /></Button>
                                <Button variant="light"><PiShoppingCartSimpleDuotone /></Button>
                                <Button variant="light"><CgProfile /></Button>
                            </Col>
                        </Row>
                    </Form>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}
