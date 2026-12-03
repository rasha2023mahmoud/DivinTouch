import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import styles from "@/components/CategoriesPage/categoriesPage.module.css";

export default function CategoriesPageSkeleton() {
    return (
        <div className={styles.categoryPage} role="status" aria-label="Loading products">
            <section className={styles.productList} aria-hidden="true">
                <div className={styles.productCounter}>
                    <Skeleton width={190} height={28} />
                    <Skeleton width={209} height={34} />
                </div>

                <div className={styles.productsContainer}>
                    {Array.from({ length: 9 }, (_, index) => (
                        <div key={index} className={styles.skeletonProductCard}>
                            <div className={styles.skeletonProductImage}>
                                <Skeleton width="100%" height="100%" borderRadius={8} />
                            </div>
                            <Skeleton width="75%" height={24} />
                            <Skeleton width={65} height={18} />
                        </div>
                    ))}
                </div>

                <div className={styles.skeletonPagination}>
                    {Array.from({ length: 5 }, (_, index) => (
                        <Skeleton key={index} width={32} height={32} borderRadius={4} />
                    ))}
                </div>
            </section>
        </div>
    );
}