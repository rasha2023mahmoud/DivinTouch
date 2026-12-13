import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import styles from "@/components/WishList/wishList.module.css";

export default function WishListSkeleton() {
    return (
        <main
            className={styles.wishListPage}
            role="status"
            aria-label="Loading wishlist"
        >
            <div className={styles.skeletonHeading} aria-hidden="true">
                <Skeleton width="18%" height={36} />
            </div>

            <div className={styles.cardsWishContainer} aria-hidden="true">
                {Array.from({ length: 8 }, (_, index) => (
                    <div key={index} className={styles.skeletonCard}>
                        <Skeleton
                            width="100%"
                            height="100%"
                            borderRadius={16}
                            className={styles.skeletonImage}
                        />
                        <Skeleton width="75%" height={18} />
                        <Skeleton width="45%" height={18} />
                        <Skeleton width="30%" height={16} />
                    </div>
                ))}
            </div>
        </main>
    );
}
