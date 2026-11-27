import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import styles from "@/components/Home/Craft/craft.module.css";

const placeholdersCrafts = [1, 2, 3, 4];

export default function CraftSkeleton() {
    return (
        <section
            className={styles.craftContainer}
            role="status"
            aria-label="Loading craft section"
        >
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 32 }}>
                <Skeleton width={240} height={36} />
            </div>
            <div className={styles.cardContainer}>
                {placeholdersCrafts.map((id) => (
                    <div className={styles.craftDetails} key={id} aria-hidden="true">
                        <div className={styles.textSide}>
                            <Skeleton width="75%" height={25} />
                            <div style={{ width: "100%" }}>
                                <Skeleton count={4} />
                            </div>
                        </div>
                        <div className={styles.craftBanner}>
                            <Skeleton width="100%" height={280} />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}