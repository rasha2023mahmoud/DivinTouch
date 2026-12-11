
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
import { Link } from "react-router-dom";
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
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
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logOut } from "@/store/slices/authSlice";


export default function NavBar() {
    const dispatch = useDispatch();
    const { accessToken, register } = useSelector((state) => state.authData);
    const navigate = useNavigate();
    const handlelogOut = () => {
        dispatch(logOut(register?.id));
        navigate("/logIn", { replace: true })
    }

    return (
        <Navbar expand="lg" className={`${navBar} bg-body-tertiary`}>
            <Container>
                <Navbar.Brand as={NavLink} to="/">
                    <img src={logo} alt="logo" />
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className={`me-auto ${styles.primaryNav}`}>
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
                            <NavDropdown.Item as={NavLink} to="/shop-categories/bodyCare" className={linkStyle}>
                                Body Care
                                <span><FaLongArrowAltRight /></span>
                            </NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item as={NavLink} to="/shop-categories/SkinCare" className={linkStyle}>
                                Shop All
                                <span><FaLongArrowAltRight /></span>
                            </NavDropdown.Item>
                        </NavDropdown>
                        <Nav.Link className={navBtns} href="#home">Contact Us</Nav.Link>
                    </Nav>
                    <Form className={formClass} onSubmit={(e) => e.preventDefault()}>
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
                            <Col xs="auto" className={`d-flex align-items-center gap-2 ${styles.actionGroup}`}>
                                <Link className={styles.actionLink} to="wishList" variant="light" aria-label="Favorites">
                                    <CiHeart />
                                </Link>
                                <Button
                                    className={styles.actionButton}
                                    variant="light"
                                    type="button"
                                    aria-label="Shopping cart"
                                >
                                    <PiShoppingCartSimpleDuotone />
                                </Button>
                                {accessToken && register ?
                                    <DropdownButton
                                        className={styles.profileDropdown}
                                        variant="light"
                                        align="end"
                                        title={`Hello: ${register?.firstName} ${register?.lastName}`}
                                        id="profile-dropdown">
                                        <Dropdown.Item as="button" type="button">Profile</Dropdown.Item>
                                        <Dropdown.Item
                                            onClick={handlelogOut}
                                            as="button"
                                            type="button">Log Out</Dropdown.Item>
                                    </DropdownButton>
                                    :
                                    <Link
                                        className={styles.actionLink}
                                        to="/register"
                                        aria-label="Register"
                                    >
                                        <CgProfile />
                                    </Link>
                                }
                            </Col>
                        </Row>
                    </Form>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}
