import { Container } from "react-bootstrap";
import { Outlet } from "react-router-dom"
import NavBar from "@/components/Shared/NavBar/NavBar";
import Footer from "@/components/Shared/Footer/Footer";
export default function MainLayOut() {
    return (
        <Container fluid className=" full-screen-preview">
            <NavBar />
            <main className="main-content">
                <Outlet />
            </main>
            <Footer />
        </Container>
    )
}
