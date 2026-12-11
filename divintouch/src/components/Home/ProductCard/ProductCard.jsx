import styles from "./productCard.module.css";
import { Navigation } from "swiper/modules";
const { ArrivalsSection } = styles;
// components 
import CardDetails from "@/components/Shared/CardDetails/CardDetails";
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
// api 
import { useSelector } from "react-redux";

export default function ProductCard() {
    const categories = useSelector((state) => state.home.categories);

    return (
        <div className={ArrivalsSection}>
            <Swiper
                modules={[Navigation]}
                loop
                navigation
                spaceBetween={16}
                slidesPerView={1}
                breakpoints={{
                    420: { slidesPerView: 1, spaceBetween: 16 },
                    768: { slidesPerView: 2, spaceBetween: 20 },
                    992: { slidesPerView: 3, spaceBetween: 24 },
                    1200: { slidesPerView: 4, spaceBetween: 24 },
                }}
            >
                {categories.map((item) => (
                    <SwiperSlide key={item.id}><CardDetails productId={item.id} imgCard={item.img}
                        productName={item.title}
                        itemDescription={item.description}
                        salePrice={item.salePrice}
                        productPrice={item.originalPrice}
                    /></SwiperSlide>
                ))}
            </Swiper>
        </div>
    )
}
