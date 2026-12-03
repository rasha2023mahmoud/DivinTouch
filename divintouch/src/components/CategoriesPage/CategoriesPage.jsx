import styles from "./categoriesPage.module.css";
import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import ButtonToolbar from 'react-bootstrap/ButtonToolbar';
import { FiFilter } from "react-icons/fi";
import { useForm } from "react-hook-form"
import CardDetails from "@/components/Home/ProductCard/CardDetails";
import { fetchCategoryData } from "@/store/slices/categoryAndFilterSlice";
import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react";
import { useMemo } from "react";

function getProductPrice(product) {
    const price = Number(String(product.salePrice ?? product.originalPrice ?? "").replace(/[^\d.]/g, ""));
    return Number.isFinite(price) ? price : null;
}

function isBestSeller(product) {
    return String(product.bedge ?? "").trim().toLowerCase() === "best seller";
}

export default function CategoriesPage({ products = [], onOpenFilters, filtersOpen }) {
    const dispatch = useDispatch();
    const categoryStates = useSelector((state) => state.category);
    useEffect(() => {
        dispatch(fetchCategoryData(categoryStates));
    }, [dispatch, categoryStates])
    const { register, handleSubmit, watch } = useForm({
        defaultValues: { sortBy: "featured" },
    });
    const onSubmit = (data) => console.log(data)
    const sortBy = watch("sortBy");
    const sortedProducts = useMemo(() => {
        const sorted = [...products];

        if (sortBy === "price-asc" || sortBy === "price-desc") {
            const direction = sortBy === "price-asc" ? 1 : -1;
            sorted.sort((left, right) => {
                const leftPrice = getProductPrice(left);
                const rightPrice = getProductPrice(right);

                if (leftPrice === null) return rightPrice === null ? 0 : 1;
                if (rightPrice === null) return -1;
                return (leftPrice - rightPrice) * direction;
            });
        } else if (sortBy === "best-seller") {
            sorted.sort((left, right) => Number(isBestSeller(right)) - Number(isBestSeller(left)));
        }

        return sorted;
    }, [products, sortBy]);

    return (
        <div className={styles.categoryPage}>
            <section className={styles.productList}>
                {/* head bar */}
                <div className={styles.productCounter}>
                    <div className={styles.counterDetails}>
                        <Button
                            type="button"
                            variant="outline-secondary"
                            className={styles.mobileFilterButton}
                            onClick={onOpenFilters}
                            aria-controls="category-filter-offcanvas"
                            aria-expanded={filtersOpen}
                        >
                            <FiFilter aria-hidden="true" />
                            Filters
                        </Button>
                        <span className={styles.counterText}>
                            Showing {sortedProducts.length === 1} products from {sortedProducts.length}
                        </span>
                    </div>
                    <form className={styles.sortForm} onSubmit={handleSubmit(onSubmit)}>
                        <select aria-label="Sort products" {...register("sortBy")}>
                            <option value="featured">Featured</option>
                            <option value="price-asc">Price: Low to High</option>
                            <option value="price-desc">Price: High to Low</option>
                            <option value="best-seller">Best Seller</option>
                        </select>
                    </form>
                </div>
                {/* middle elements */}
                <div className={styles.productsContainer}>
                    {products.length === 0 ? (
                        <div className={styles.productMessage}>
                            <p>No Product Found</p>
                        </div>
                    ) : (
                        sortedProducts.map((product) => (
                            <CardDetails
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
                {/* navigation buttons */}
                <ButtonToolbar className={styles.pagination} aria-label="Pagination">
                    <ButtonGroup aria-label="Page navigation">
                        <Button type="button" className={styles.pageButton} aria-label="Previous page">
                            ‹
                        </Button>
                        <Button type="button" className={styles.pageButton} aria-current="page">
                            1
                        </Button>
                        <Button type="button" className={styles.pageButton}>2</Button>
                        <Button type="button" className={styles.pageButton}>3</Button>
                        <Button type="button" className={styles.pageButton} aria-label="Next page">
                            ›
                        </Button>
                    </ButtonGroup>
                </ButtonToolbar>
            </section >
        </div >
    );
}
