import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
export default function Error() {
    return (
        <Container className="notFound" style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            margin: "0 auto",
            flexDirection: "column",
        }}>
            <Link to="/" replace={true}>Looks like you have reached to non - existend page.</Link >
        </Container >
    )
}