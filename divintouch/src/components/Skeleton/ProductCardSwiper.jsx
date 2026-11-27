import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Row, Col } from "react-bootstrap";
import styles from "@/components/Home/ProductCard/productCard.module.css";

const placeholders = [
    { id: 1, className: "" },
    { id: 2, className: "d-none d-md-block" },
    { id: 3, className: "d-none d-lg-block" },
    { id: 4, className: "d-none d-xl-block" },
];

export default function ProductCardSwiper() {
    return (
        <div className={styles.ArrivalsSection}>
            <Row className="row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-3">
                {placeholders.map(({ id, className }) => (
                    <Col key={id} className={className} aria-hidden="true">
                        <div className={styles.productDetails}>
                            <Skeleton width="100%" height={220} />
                            <Skeleton width="75%" height={24} />
                            <Skeleton width={65} height={18} />
                        </div>
                    </Col>
                ))}
            </Row>
        </div>
    );
}