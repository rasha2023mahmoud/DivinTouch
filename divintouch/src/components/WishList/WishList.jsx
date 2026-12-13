import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import wishListApi from "@/Service/wishListApi";
import CardDetails from "@/components/Shared/CardDetails/CardDetails";
import Heading from "../Shared/Heading/Heading";
import styles from "./wishList.module.css";

export default function WishList() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { products, error } = useSelector((state) => state.wishList);

    useEffect(() => {
        dispatch(wishListApi());
    }, [dispatch]);

    const handleProductClick = () => {
        navigate(`/product/1`);
    };

    return (
        <main className={styles.wishListPage}>
            <Heading HeaderText="WishList" />
            <div className={styles.cardsWishContainer}>
                {error ? (
                    <p className={styles.productMessage} role="alert">
                        {error}
                    </p>
                ) : products.length === 0 ? (
                    <p
                        style={{ color: "var( --theme_dark_color)", fontWeight: "600" }}
                        className={styles.productMessage}>
                        No Product Found
                    </p>
                ) : (
                    products.map((product) => (
                        <CardDetails
                            onClick={() => handleProductClick(product.id)}
                            productId={product.id}
                            key={product.id}
                            updateBedge={product.bedge}
                            imgCard={product.imgProductList}
                            productName={product.imgProdTitle}
                            salePrice={product.salePrice || product.originalPrice || ""}
                            productPrice={product.salePrice ? product.originalPrice || "" : ""}
                            productQuantity={product.productQuantity}
                        />
                    ))
                )}
            </div>
        </main>
    );
}
