import { Offcanvas } from "react-bootstrap";
import { lazy, Suspense } from "react";
import { useState, useEffect, useMemo, useRef } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Lottie } from 'lottie-react';
import styles from "./ShopCategories.module.css";
import Heading from "@/components/Shared/Heading/Heading";
const CategoryFilters = lazy(() => import("@/components/CategoriesPage/CategoryFilters"))
const CategoriesPage = lazy(() => import("@/components/CategoriesPage/CategoriesPage"));
import CategoriesPageSkeleton from "@/components/Skeleton/CategoriesPageSkeleton";
import questionErrorAnimation from "@/assets/lottieHandler/QuestioningError.json";
import { fetchCategoryData, fetchFilterOptions } from "@/store/slices/categoryAndFilterSlice";

const initialFilters = {
    categories: [],
    skinTypes: [],
    productTypes: [],
    price: [0, 500],
};

function normalizeValue(value) {
    return String(value ?? "")
        .trim()
        .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
        .toLowerCase()
        .replace(/[\s_]+/g, "-");
}

function matchesSelectedOptions(product, fields, selectedOptions) {
    if (
        selectedOptions.length === 0
        || selectedOptions.some((option) => ["all", "all-skin-types"].includes(normalizeValue(option)))
    ) {
        return true;
    }

    const productValues = fields.flatMap((field) => {
        const value = product[field];
        return Array.isArray(value) ? value : value == null ? [] : [value];
    }).map(normalizeValue);

    return productValues.some((value) => selectedOptions.some(
        (option) => normalizeValue(option) === value,
    ));
}

function getProductPrice(product) {
    const rawPrice = product.price ?? product.salePrice ?? product.originalPrice;
    const parsedPrice = Number(String(rawPrice ?? "").replace(/[^0-9.]/g, ""));
    return Number.isFinite(parsedPrice) ? parsedPrice : null;
}

export default function ShopCategories() {
    const [showFilters, setShowFilters] = useState(false);
    const { prefix: categoryName } = useParams();
    const [filters, setFilters] = useState(initialFilters);
    const priceRangeInitialized = useRef(false);
    const dispatch = useDispatch();
    const {
        categoryState = "idle",
        products =[],
        categoryError = null,
        filterOptions = {},
        filterStatus = "idle",
        filterError = null,
    } = useSelector((state) => state.category ?? {});

    /* هنا بنعمل useEffect عشان نجيب البيانات من الاند بوينت تبع الكاتيجوري ونعرضها في الصفحة
    وهي اللي بتمرر البيانات لملف الفلتر ولملف عرض الكاتيجوري وبالتالي مش محتاجين نعمل استيراد لملف 
    slice 
    في ملف الكاتيجوري والفلتر مرة اخرى 
    */
    useEffect(() => {
        if (categoryName) {
            dispatch(fetchCategoryData(categoryName));
        }
    }, [categoryName, dispatch]);

    useEffect(() => {
        if (filterStatus === "idle") {
            dispatch(fetchFilterOptions());
        }
    }, [filterStatus, dispatch]);

    useEffect(() => {
        if (filterStatus !== "succeeded" || priceRangeInitialized.current) {
            return;
        }

        const priceRange = Array.isArray(filterOptions.Price) && filterOptions.Price.length === 2
            ? filterOptions.Price
            : initialFilters.price;

        priceRangeInitialized.current = true;
        setFilters((currentFilters) => ({
            ...currentFilters,
            price: [...priceRange],
        }));
    }, [filterOptions.Price, filterStatus]);

    const visibleProducts = useMemo(() => {
        const productList = Array.isArray(products) ? products : [];

        return productList.filter((product) => {
            const price = getProductPrice(product);
            const [minimumPrice, maximumPrice] = filters.price;

            if (price === null || price < minimumPrice || price > maximumPrice) {
                return false;
            }

            return matchesSelectedOptions(
                product,
                ["category", "categoryName", "categories", "value"],
                [categoryName],
            ) && matchesSelectedOptions(
                product,
                ["category", "categoryName", "categories", "value"],
                filters.categories,
            ) && matchesSelectedOptions(
                product,
                ["skinType", "skinTypes"],
                filters.skinTypes,
            ) && matchesSelectedOptions(
                product,
                ["productType", "productTypes", "type"],
                filters.productTypes,
            );
        });
    }, [products, filters, categoryName]);

    const filterProps = {
        filters,
        filterOptions,
        onFiltersChange: setFilters,
        filterStatus,
        filterError,
    };

    return (
        <>
            <div className={styles.headingCategories}>
                <Heading HeaderText="Shop All Products" />
                <p>Discover our collection of carefully crafted skincare essentials designed to nourish,
                    hydrate, and enhance your natural beauty.</p>
            </div>
            <div className={styles.shopCategories}>
                <aside className={styles.desktopFilters}>
                    <Suspense fallback={null}>
                        <CategoryFilters {...filterProps} />
                    </Suspense>
                </aside>

                <main className={styles.catalog}>
                    {categoryState === "failed" ? (
                        <div className="container py-5 text-center" role="alert">
                            <Lottie
                                animationData={questionErrorAnimation}
                                loop
                                style={{ width: 220, height: 220, margin: "0 auto" }}
                            />
                            <p>{categoryError}</p>
                            <button
                                type="button"
                                className="btn btn-dark"
                                onClick={() => dispatch(fetchCategoryData(categoryName))}
                            >
                                إعادة المحاولة
                            </button>
                        </div>
                    ) : categoryState === "loading" ? (
                        <CategoriesPageSkeleton />
                    ) : (
                        <Suspense fallback={<CategoriesPageSkeleton />}>
                            <CategoriesPage
                                products={visibleProducts}
                                onOpenFilters={() => setShowFilters(true)}
                                filtersOpen={showFilters}
                            />
                        </Suspense>
                    )}
                </main>

                <Offcanvas
                    id="category-filter-offcanvas"
                    show={showFilters}
                    onHide={() => setShowFilters(false)}
                    placement="start"
                    className={styles.filterOffcanvas}
                >
                    <Offcanvas.Header closeButton>
                        <Offcanvas.Title id="category-filter-title">Filters</Offcanvas.Title>
                    </Offcanvas.Header>
                    <Offcanvas.Body>
                        <Suspense fallback={null}>
                            <CategoryFilters {...filterProps} />
                        </Suspense>
                    </Offcanvas.Body>
                </Offcanvas>
            </div>
        </>
    );
}
