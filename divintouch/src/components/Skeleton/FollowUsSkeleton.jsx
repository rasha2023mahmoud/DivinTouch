import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import styles from "@/components/Home/FollowUs/follow.module.css";
const placeholdersInsta = [1, 2, 3, 4, 5, 6];

export default function FollowUsSkeleton() {
    return (
        <section
            className={styles.followSection}
            role="status"
            aria-label="Loading Instagram feed"
        >
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
                <Skeleton width={400} height={36} />
            </div>
            <div className={styles.paragraphContainer} aria-hidden="true">
                <Skeleton count={2} />
            </div>
            <div className={styles.cardsRow}>
                {placeholdersInsta.map((id) => (
                    <div className={styles.cardFollow} key={id} aria-hidden="true">
                        <Skeleton width="100%" height="100%" />
                    </div>
                ))}
            </div>
        </section>
    );
}