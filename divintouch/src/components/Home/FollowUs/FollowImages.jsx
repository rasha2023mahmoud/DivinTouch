import styles from "./follow.module.css";
const { cardFollow, instaImages, instaProfile } = styles;
export default function FollowImages({ instaFollow, instaModel, instaLink }) {
    return (
        <div className={cardFollow}>
            <a
                href={instaLink}
                className={instaImages}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Instagram"
            >
                {instaFollow}
            </a>
            <img
                loading="lazy"
                decoding="async"
                className={instaProfile} src={instaModel} alt="Instagram post" />
        </div>
    )
}
