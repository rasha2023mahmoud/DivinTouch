import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import styles from "@/components/ProductDetailsPage/productPageDetails.module.css";

export default function ProductDetaislsSkeleton() {
    return (
        <div
            className={`${styles.parentContainer} container-fluid`}
            role="status"
            aria-label="Loading product details"
        >
            <div
                className={`${styles.productsHeader} d-flex justify-content-between align-items-center mb-4`}
                aria-hidden="true"
            >
                <Skeleton width={38} height={16} />
                <Skeleton width={12} height={12} />
                <Skeleton width={70} height={16} />
                <Skeleton width={12} height={12} />
                <Skeleton width={150} height={16} />
            </div>

            <div className={`${styles.productPage} row g-4 g-lg-5`} aria-hidden="true">
                <main className={`${styles.productPageDetails} col-12 col-lg-7`}>
                    <section className={styles.productGallery}>
                        <div className={styles.mainSwiper}>
                            <Skeleton width="100%" height="100%" borderRadius={20} />
                        </div>

                        <div className={`${styles.thumbsSwiper} mt-3 d-flex gap-2`}>
                            {Array.from({ length: 5 }, (_, index) => (
                                <div
                                    key={index}
                                    className={styles.thumbnailSlide}
                                    style={{ height: "100%", flex: "1 1 0" }}
                                >
                                    <Skeleton width="100%" height="100%" borderRadius={5} />
                                </div>
                            ))}
                        </div>
                    </section>
                </main>

                <aside className={`${styles.productDetails} col-12 col-lg-5`}>
                    <Skeleton width="70%" height={24} style={{ marginBottom: "0.5rem" }} />
                    <Skeleton width={160} height={16} style={{ marginBottom: "0.75rem" }} />
                    <Skeleton width={75} height={18} style={{ marginBottom: "1rem" }} />

                    <div className={styles.detailsDescription}>
                        <Skeleton count={3} height={16} />
                    </div>

                    <div className={styles.quantitySection}>
                        <Skeleton width={60} height={16} style={{ marginBottom: "0.5rem" }} />
                        <Skeleton width={120} height={40} borderRadius={6} />
                    </div>

                    <div className={styles.bayButtons}>
                        <Skeleton height={48} borderRadius={20} />
                        <Skeleton height={48} borderRadius={20} />
                    </div>

                    <div className={styles.productInfo}>
                        {Array.from({ length: 3 }, (_, index) => (
                            <Skeleton
                                key={index}
                                height={34}
                                style={{ display: "block", marginBottom: "0.75rem" }}
                            />
                        ))}
                    </div>

                    <div className={styles.webSiteIcons}>
                        {Array.from({ length: 4 }, (_, index) => (
                            <Skeleton key={index} circle width={40} height={40} />
                        ))}
                    </div>
                </aside>
            </div>
        </div>
    );
}
