import styles from "./reviwes.module.css";
const { reviwesSection, cardsContainers } = styles;
// components 
import Heading from "@/components/Shared/Heading/Heading";
import ReviwesDetails from "./ReviwesDetails";

// api
import { useSelector } from "react-redux";

export default function ReviwesClient() {
    const discoverReviwes = useSelector((state) => state.home.discoverReviwes);
    return (
        <div className={reviwesSection}>
            <Heading HeaderText="Hear What Our Customers Are Saying" />
            <div className={cardsContainers}>
                {Array.isArray(discoverReviwes) && discoverReviwes.map((items) => (
                    <ReviwesDetails
                        key={items.id}
                        reviweDescription={items.reviwe}
                        clientImg={items.imgReview}
                        clientName={items.name}
                        clientCity={items.country}
                    />
                ))}
            </div>
        </div>
    )
}
