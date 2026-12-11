import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import styles from "@/components/RegisterFrom/registerForm.module.css";

export default function RegisterFormSkeleton() {
    return (
        <section
            className={styles.registerPage}
            role="status"
            aria-label="Loading registration form"
        >
            <div className={styles.registerForm} aria-hidden="true">
                <div className={styles.title}>
                    <Skeleton width={220} height={38} />
                </div>

                <div className={styles.fields}>
                    {Array.from({ length: 4 }, (_, index) => (
                        <div className={styles.input} key={index}>
                            <Skeleton height={32} />
                        </div>
                    ))}
                    {Array.from({ length: 2 }, (_, index) => (
                        <div className={`${styles.input} ${styles.fullWidth}`} key={`full-${index}`}>
                            <Skeleton height={32} />
                        </div>
                    ))}
                </div>

                <div className={styles.button}>
                    <Skeleton width="100%" height="100%" borderRadius={8} />
                </div>

                <div className={styles.loginPrompt}>
                    <Skeleton width={220} height={20} />
                </div>
            </div>
        </section>
    );
}
