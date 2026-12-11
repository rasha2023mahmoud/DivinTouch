import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import styles from "@/components/LogInForm/logInForm.module.css";

export default function LoginFormSkeleton() {
    return (
        <section
            className={styles.loginPage}
            role="status"
            aria-label="Loading login form"
        >
            <div className={styles.loginForm} aria-hidden="true">
                <div className={styles.title}>
                    <Skeleton width={140} height={38} />
                </div>

                <div className={styles.fields}>
                    <div className={styles.input}>
                        <Skeleton height={32} />
                    </div>
                    <div className={styles.input}>
                        <Skeleton height={32} />
                    </div>
                    <div className={`${styles.input} ${styles.fullWidth}`}>
                        <Skeleton height={32} />
                    </div>
                </div>

                <div className={styles.button}>
                    <Skeleton width="100%" height="100%" borderRadius={8} />
                </div>

                <div className={styles.signupPrompt}>
                    <Skeleton width={220} height={20} />
                </div>
            </div>
        </section>
    );
}
