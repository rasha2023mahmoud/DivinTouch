import styles from "./cardDetails.module.css";
import Badge from "react-bootstrap/Badge";
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
import { Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import likeActToggle from "@/Service/likeActToogle";
const {
    productDetails,
    itemDesc,
    productImg,
    productTitle,
    priceRow,
    price,
    productPrice: originalPrice,
    stylesRating,
    stylesQuantity,
    favBtin
} = styles;

export default function CardDetails({
    imgCard,
    productName,
    salePrice,
    productPrice,
    itemDescription,
    updateBedge,
    productQuantity,
    productId,
    onClick,
}) {
    const dispatch = useDispatch();
    const isFavorite = useSelector((state) =>
        productId !== undefined && productId !== null
            ? state.wishList.itemsId.some((id) => String(id) === String(productId))
            : false
    );

    const handleFavoriteClick = (event) => {
        event.stopPropagation();
        if (productId === undefined || productId === null) {
            return;
        }

        dispatch(likeActToggle(productId));
    };

    return (
        <div
            className={`${productDetails} ${onClick ? styles.clickableCard : ""}`}
            onClick={onClick}
            onKeyDown={onClick ? (event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onClick();
                }
            } : undefined}
            role={onClick ? "button" : undefined}
            tabIndex={onClick ? 0 : undefined}
        >
            <div className={styles.imageFrame}>
                {updateBedge ? (
                    <Badge bg="secondary">{updateBedge}</Badge>
                ) : null}
                <Button
                    type="button"
                    variant="light"
                    className={`${favBtin} ${isFavorite ? styles.favoriteActive : ""}`}
                    aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                    aria-pressed={isFavorite}
                    disabled={productId === undefined || productId === null}
                    onClick={handleFavoriteClick}
                    onKeyDown={(event) => event.stopPropagation()}
                >
                    {isFavorite ? <FaHeart aria-hidden="true" /> : <CiHeart aria-hidden="true" />}
                </Button>
                <img
                    loading="lazy"
                    decoding="async"
                    className={productImg}
                    src={imgCard}
                    alt={productName || "Product"}
                />
            </div>
            <h6 className={productTitle}>{productName}</h6>
            <p className={itemDesc}>{itemDescription}</p>
            <div className={priceRow}>
                <span className={price}>{salePrice}</span>
                <span className={originalPrice}>{productPrice}</span>
                <span className={stylesRating} role="img" aria-label="5 out of 5 stars">
                    ★★★★★
                </span>
                <span className={stylesQuantity}>{productQuantity}</span>
            </div>
        </div>
    );
}
