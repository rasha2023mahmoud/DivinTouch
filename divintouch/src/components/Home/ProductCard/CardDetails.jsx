import styles from "./productCard.module.css";
const { productDetails, itemDesc, productImg, producttite, priceRow, price, productPrice: originalPrice, stylesRating } = styles;


export default function CardDetails({ imgCard, productName, salePrice, productPrice, itemDescription }) {
    return (
        <div className={productDetails}>
            <img
                loading="lazy"
                decoding="async"
                className={productImg} src={imgCard} alt="product-datils" />
            <h6 className={producttite}>{productName}</h6>
            <p className={itemDesc}>{itemDescription}</p>
            <div className={priceRow}>
                <span className={price}>{salePrice}</span>
                <span className={originalPrice}>{productPrice}</span>
                <span className={stylesRating} role="img" aria-label="5 out of 5 stars">★★★★★</span>
            </div>
        </div>
    )
}
