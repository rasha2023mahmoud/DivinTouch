import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Col, Row } from "react-bootstrap";
import styles from "@/components/Home/IconsHeader/iconsHeader.module.css";

const placeholders = [1, 2, 3, 4, 5, 6, 7];

export default function IconsHeaderSkeleton() {
    return (
        <div className={styles.iconsHeadContainer} role="status" aria-label="Loading benefits">
            <Row className={`${styles.iconsBox} row-cols-2 row-cols-md-4 row-cols-lg-7 g-4 text-center`}>
                {placeholders.map((item) => (
                    <Col className={styles.insideBox} key={item} aria-hidden="true">
                        <Skeleton
                            circle
                            width={60}
                            height={60}
                            enableAnimation
                        />
                        <Skeleton
                            width={90}
                            height={14}
                            enableAnimation
                        />
                    </Col>
                ))}
            </Row>
        </div>
    );
}