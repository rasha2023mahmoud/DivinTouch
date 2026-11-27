
import styles from "./mainBanner.module.css";
import Tilt from "react-parallax-tilt";
import { Button, Badge } from "react-bootstrap";
import { useEffect, useRef, useState } from "react";
// api
import { useSelector } from "react-redux";
const { leftSide, rightSide, salePrice, originPrice } = styles;
export default function MainBanner() {
    const heroBanner = useSelector((state) => state.home.heroBanner?.[0])
    const bannerRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const banner = bannerRef.current;
        if (!banner) return undefined;

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.disconnect();
            }
        }, { threshold: 0.2 });

        observer.observe(banner);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={bannerRef}
            className={`${styles.banner} ${isVisible ? styles.isVisible : ""}`}
        >
            <div className={leftSide}>
                <h1>Unveil Your Natural, Radiant Glow</h1>
                <p>Elevate your skincare routine with DivineTouch. Experience the perfect blend of nature and science for flawless, glowing skin.</p>
                <Button variant="dark">Shop Now</Button>
            </div>
            <div className={rightSide}>
                <Tilt
                    className={styles.heroTilt}
                    tiltMaxAngleX={15}
                    tiltMaxAngleY={15}
                    scale={1.04}
                    transitionSpeed={400}
                    glareEnable={true}
                    glareMaxOpacity={0.25}
                    glareColor="#ffffff"
                    glarePosition="all"
                    style={{ borderRadius: "16px", overflow: "hidden" }}
                >
                    {heroBanner?.heroImg && (
                        <img
                            loading="eager"
                            fetchPriority="high"
                            className={styles.heroImage}
                            src={heroBanner.heroImg}
                            alt="banner-img"
                        />
                    )}
                </Tilt>
                {heroBanner?.firstImg && (
                    <img className={styles.firstImage} src={heroBanner.firstImg} alt="first-img" />
                )}
                {heroBanner?.secondImg && (
                    <img className={styles.secondImage} src={heroBanner.secondImg} alt="second-img" />
                )}
                <Badge bg="secondary" className={styles.productBadge}>
                    <h6>Eco-Friendly Body Scrub</h6>
                    <div className={styles.priceRow}>
                        <span className={salePrice}>$120.00</span>
                        <span className={originPrice}>$140.00</span>
                        <span className={styles.rating} role="img" aria-label="5 out of 5 stars">★★★★★</span>
                    </div>
                </Badge>
            </div>
        </section>
    )
}
