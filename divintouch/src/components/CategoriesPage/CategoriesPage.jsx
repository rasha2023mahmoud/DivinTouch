import styles from "./categoriesPage.module.css";
import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import ButtonToolbar from 'react-bootstrap/ButtonToolbar';
import { FiFilter } from "react-icons/fi";
import { useForm } from "react-hook-form"
import CardDetails from "@/components/Shared/CardDetails/CardDetails";
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";

function getProductPrice(product) {
    const price = Number(String(product.salePrice ?? product.originalPrice ?? "").replace(/[^\d.]/g, ""));
    return Number.isFinite(price) ? price : null;
}

function isBestSeller(product) {
    return String(product.bedge ?? "").trim().toLowerCase() === "best seller";
}


/** 
 * هنا ربط الفلتر والكاتيجور من خلال prop => products = [],
 * القادم من الملف الرئيسي اللي بيجمع الفلتر والكاتيجوري مع بعض 
 * لما المستخدم يغير الفلاتر في CategoryFilters
 *  الـ Parent بيحدّث قائمة المنتجات 
 * (مثلاً من Redux slice أو بحسابها في الـ Parent) ويبعت المنتجات المفلترة بالفعل كـ 
 * products جديدة لـ CategoriesPage.
*/
export default function CategoriesPage({ products = [], onOpenFilters, filtersOpen }) {
    // handle routin click to product details page 
    const navigate = useNavigate();
    const handleProductClick = () => {
        // ولكن في حين اكمال البيانات نستبدلها ب productIdضع
        navigate("/product/1")
    }
    const { register, handleSubmit, watch } = useForm({
        defaultValues: { sortBy: "featured" },
    });
    const onSubmit = (data) => console.log(data)
    const sortBy = watch("sortBy");
    /*
    وضعنا قائمة المنتجات القادمة من props 
     في مصفوفة ليساعدنا على الترتيب 
    */
    const sortedProducts = useMemo(() => {
        const sorted = [...products];
        //هنا مرتبط بترتيب الاسعار في الرينج مع اسعار المنتجات  وعشان نربط قيم الاسعار في الاند بوينت بالعناصر في الفلتر
        /*
         asc اختصار Ascending = تصاعدي (من الأقل للأعلى: Low to High).
        desc اختصار Descending = تنازلي (من الأعلى للأقل: High to Low). 
         */
        if (sortBy === "price-asc" || sortBy === "price-desc") {
            const direction = sortBy === "price-asc" ? 1 : -1; // chosse left price or right price
            sorted.sort((left, right) => {
                const leftPrice = getProductPrice(left);
                const rightPrice = getProductPrice(right);

                if (leftPrice === null) return rightPrice === null ? 0 : 1;
                if (rightPrice === null) return -1;
                return (leftPrice - rightPrice) * direction;
            });
        } else if (sortBy === "best-seller") { //وظيفتها تعرف هل المنتج عليه علامة Best Seller أم لا.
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
                            Showing {sortedProducts.length == 0 ? 0 : sortedProducts.length} products from {sortedProducts.length} .
                        </span>
                    </div>
                    <form className={styles.sortForm} onSubmit={handleSubmit(onSubmit)}>
                        <select aria-label="Sort products" {...register("sortBy")}>
                            {/* ربطنا القيم الموجودة في الدالة وفي الشرط بالعناصر  */}
                            <option value="featured">Featured</option>
                            <option value="price-asc">Price: Low to High</option>
                            <option value="price-desc">Price: High to Low</option>
                            <option value="best-seller">Best Seller</option>
                        </select>
                    </form>
                </div>
                {/* middle elements  ربطنا الاند بوينت من الملفات الخاصة ب slice*/}
                <div className={styles.productsContainer}>
                    {products.length === 0 ? (
                        <div className={styles.productMessage}>
                            <p>No Product Found</p>
                        </div>
                    ) : (
                        sortedProducts.map((product) => (
                            <CardDetails
                                onClick={handleProductClick}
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
