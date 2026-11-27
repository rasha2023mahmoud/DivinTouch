// components
import Heading from "@/components/Shared/Heading/Heading";
import CraftDetails from "./CraftDetails";
// styles
import styles from "./craft.module.css";
const { craftContainer, cardContainer } = styles;

// api 
import { useSelector } from "react-redux";
export default function Craft() {
    const discoverOurCraft = useSelector((state) => state.home.discoverOurCraft)
    return (
        <section className={craftContainer}>
            <Heading HeaderText="Discover Our Craft" />
            <div className={cardContainer}>
                {discoverOurCraft.map((items) => (
                    <CraftDetails craftTitle={items.title}
                        key={items.id}
                        craftDescription={items.descritionCraft}
                        craftImg={items.img}
                    />
                ))}
            </div>
        </section>
    )
}
