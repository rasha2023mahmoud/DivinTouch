import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Row, Col } from "react-bootstrap";
import styles from "@/components/Home/ChooseLook/chooseLook.module.css";
const placeholdersLooks = [
    { id: 1, className: "" },
    { id: 2, className: "d-none d-md-block" },
    { id: 3, className: "d-none d-lg-block" },
];
export default function ChooseLookSkeleton() {
    return (
        <div className={styles.chooseLookContainer}>
            <Row className="row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-3">
                {placeholdersLooks.map(({ id, className }) => (
                    <Col key={id} className={className} aria-hidden="true">
                        <div className={styles.lookCard}>
                            <Skeleton width="100%" height={220} />
                            <Skeleton width="75%" height={24} />
                            <Skeleton width={323} height={384} />
                        </div>
                    </Col>
                ))}
            </Row>
        </div>
    )
}
