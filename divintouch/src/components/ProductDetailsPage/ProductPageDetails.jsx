import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Thumbs } from "swiper/modules";
import { Button, Form } from 'react-bootstrap';
import "swiper/css";
import "swiper/css/free-mode";
import styles from "./productPageDetails.module.css";
import Accordion from 'react-bootstrap/Accordion';
// icons
import { TiSocialFacebook } from "react-icons/ti";
import { TiSocialInstagram } from "react-icons/ti";
import { TiSocialLinkedin } from "react-icons/ti";
import { SlSocialPintarest } from "react-icons/sl";
import { FaArrowRight } from "react-icons/fa";
// useNavigation
import { useNavigate } from "react-router-dom";
// api
import { fetchProductPageData } from "@/store/slices/productDetailsSlice";
import { useDispatch, useSelector } from "react-redux";
import ProductDetaislsSkeleton from "../Skeleton/ProductDetaislsSkeleton";

export default function ProductPageDetails() {
    const navigate = useNavigate()
    // dispatch
    const dispatch = useDispatch();
    const { productId } = useParams();
    const { productsData, productsDetailsState, productsError } = useSelector((state) => state.productDetails);

    // swiper
    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    // quantity state
    const [quantity, setQuantity] = useState(1);


    const handleIncrement = () => setQuantity((current) => current + 1)
    // decrement quantity
    const handleDecrement = () => setQuantity((current) => Math.max(1, current - 1))
    // manual quantity
    const manualQuantity = (event) => {
        const value = Number(event.target.value);
        if (Number.isInteger(value) && value >= 1)
            setQuantity(value)
    }
    // handle navigation 
    const handleNavigateHome = () => {
        navigate("/")
    }
    const allProducts = () => {
        navigate("/shop-categories/SkinCare")
    }
    // fetch data
    const product = productsData.find((item) => String(item.id) === productId)
    const galleryImages = product ? [
        product.heroImgDetails,
        product.relatedImg1,
        product.relatedImg2,
        product.relatedImg3,
        product.relatedImg4,
    ].filter(Boolean) : [];
    useEffect(() => {
        dispatch(fetchProductPageData())
    }, [dispatch]);
    if (productsDetailsState === 'idle' || productsDetailsState === 'loading') {
        return <ProductDetaislsSkeleton />
    }
    if (productsDetailsState === 'failed') {
        return <p role="alert">{productsError}</p>
    }
    if (!product) {
        return <p role="alert"
            style={{ margin: "100px auto", fontWeight: "600", color: "#324C44" }}
        >Product not found.</p>
    }



    return (
        <>
            <div className={`${styles.parentContainer} container-fluid`}>
                {/* nav buttons */}
                <div className={`${styles.productsHeader} d-flex justify-content-between align-items-center mb-4`}>
                    <Button
                        onClick={handleNavigateHome}
                        variant="link">Home</Button>
                    <FaArrowRight />
                    <Button
                        onClick={allProducts}
                        variant="link">All Product</Button>
                    <FaArrowRight />
                    <span className={styles.currentProduct}>{product.productName}</span>
                </div>

                <div className={`${styles.productPage} row g-4 g-lg-5`}>
                    {/* product images */}
                    <main className={`${styles.productPageDetails} col-12 col-lg-7`}>
                        <section className={styles.productGallery} aria-label="Product images">
                            <Swiper
                                className={styles.mainSwiper}
                                modules={[Thumbs]}
                                thumbs={{
                                    swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
                                }}
                                spaceBetween={12}
                            >
                                {galleryImages.map((image, index) => (
                                    // key={`${image}-${index}`} لتبديل الصور في البانر 
                                    <SwiperSlide key={`${image}-${index}`}>
                                        <img
                                            className={styles.mainImage}
                                            src={image}
                                            alt={`${product.productName} view ${index + 1}`}
                                        />
                                    </SwiperSlide>
                                ))}
                            </Swiper>

                            <Swiper
                                className={`${styles.thumbsSwiper} mt-3`}
                                modules={[FreeMode, Thumbs]}
                                onSwiper={setThumbsSwiper}
                                watchSlidesProgress
                                freeMode
                                spaceBetween={10}
                                slidesPerView={5}
                                breakpoints={{
                                    420: { slidesPerView: 5 },
                                    576: { slidesPerView: 5 },
                                }}
                            >
                                {galleryImages.map((image, index) => (
                                    <SwiperSlide className={styles.thumbnailSlide} key={`${image}-${index}`}>
                                        <img
                                            className={styles.thumbnailImage}
                                            src={image}
                                            alt={`${product.productName} view ${index + 1}`}
                                        />
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </section>
                    </main>
                    {/* product information */}
                    <aside className={`${styles.productDetails} col-12 col-lg-5`}>
                        <h1 className={styles.productTitle}>{product.productName}</h1>
                        <span className={styles.productCode}>SKU: {product.sku}</span>
                        <h6 className={styles.productPrice}>{product.price}</h6>
                        <p className={styles.detailsDescription}>
                            {product.productDetail}
                        </p>
                        {/* quantity */}
                        <div className={styles.quantitySection}>
                            <span className={styles.quantityLabel}>Quantity</span>
                            <div className={`${styles.quantityContainer} mb-4`}>
                                <Button
                                    variant="outline-secondary"
                                    onClick={handleDecrement}
                                    disabled={quantity <= 1}
                                    aria-label="Decrease quantity"
                                >
                                    −
                                </Button>
                                <Form.Control
                                    type="number"
                                    value={quantity}
                                    onChange={manualQuantity}
                                    className={styles.quantityInput}
                                    aria-label="Quantity"
                                    min={1}
                                />
                                <Button
                                    variant="outline-secondary"
                                    onClick={handleIncrement}
                                    aria-label="Increase quantity"
                                >
                                    +
                                </Button>
                            </div>
                        </div>
                        <div className={styles.bayButtons}>
                            <Button className={styles.addToCard}>
                                Add To cart
                            </Button>
                            <Button className={styles.buyNow}>
                                Buy Now
                            </Button>
                        </div>
                        {/* Accordion */}
                        <div className={styles.productInfo}>
                            <Accordion defaultActiveKey="0">
                                <Accordion.Item className={styles.accordianItem} eventKey="0">
                                    <Accordion.Header>Product Info</Accordion.Header>
                                    <Accordion.Body>
                                        {product.productInfo}
                                    </Accordion.Body>
                                </Accordion.Item>
                                <Accordion.Item className={styles.accordianItem} eventKey="1">
                                    <Accordion.Header>Return & Refund Policy</Accordion.Header>
                                    <Accordion.Body>
                                        {product.policy}
                                    </Accordion.Body>
                                </Accordion.Item>
                                <Accordion.Item className={styles.accordianItem} eventKey="2">
                                    <Accordion.Header>Shipping Info</Accordion.Header>
                                    <Accordion.Body>
                                        {product.shippingInfo}
                                    </Accordion.Body>
                                </Accordion.Item>
                            </Accordion>

                        </div>
                        <div className={styles.webSiteIcons}>
                            <Button variant="light"> <TiSocialFacebook /></Button>
                            <Button variant="light"><TiSocialInstagram /></Button>
                            <Button variant="light"><TiSocialLinkedin /></Button>
                            <Button variant="light"> <SlSocialPintarest /></Button>
                        </div>
                    </aside>
                </div>
            </div>
        </>
    );
}
