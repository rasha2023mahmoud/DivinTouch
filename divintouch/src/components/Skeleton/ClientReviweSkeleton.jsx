import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import styles from "@/components/Home/ReviwesClient/reviwes.module.css";
const placeholdersReviwes = [1, 2, 3, 4];

export default function ClientReviweSkeleton() {
    return (
        <section
            className={styles.reviwesSection}
            role="status"
            aria-label="Loading customer reviews"
        >
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 32 }}>
                <Skeleton width={320} height={36} />
            </div>
            <div className={styles.cardsContainers}>
                {placeholdersReviwes.map((id) => (
                    <div className={styles.reviwesCard} key={id} aria-hidden="true">
                        <div className={styles.reviweDesc}>
                            <Skeleton count={4} />
                        </div>
                        <div className={styles.clientInfoRow}>
                            <div className={styles.imgSide}>
                                <Skeleton circle width={100} height={100} />
                            </div>
                            <div className={styles.clientText}>
                                <Skeleton width="75%" height={18} />
                                <Skeleton width="55%" height={15} />
                            </div>
                            <Skeleton width={65} height={16} />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
