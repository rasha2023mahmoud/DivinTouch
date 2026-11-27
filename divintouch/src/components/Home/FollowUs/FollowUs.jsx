import FollowImages from "./FollowImages";
import Heading from "@/components/Shared/Heading/Heading";
import styles from "./follow.module.css";
import { TiSocialInstagram } from "react-icons/ti";
const { followSection, paragraphContainer, cardsRow } = styles;
// api
import { useSelector } from "react-redux";
export default function FollowUs() {
    const followUs = useSelector((state) => state.home.followUs);
    // console.log('Value of followUs:', followUs, 'Type:', typeof followUs);
    return (
        <section className={followSection}>
            <Heading HeaderText="Follow Us on Instagram @DivineTouchBeauty" />
            <div className={paragraphContainer}>
                <p>
                    Discover the latest trends, tips, and exclusive offers. Join our community and share your beauty journey with #DivineTouchBeauty
                </p>
            </div>
            <div className={cardsRow}>
                {followUs.map((items) => (
                    <FollowImages
                        key={items.id}
                        instaLink={items.link}
                        instaFollow={<TiSocialInstagram />}
                        instaModel={items.followImg}
                    />
                ))}

            </div>
        </section>
    )
}
