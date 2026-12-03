import { Checkbox, FormControlLabel, Slider } from "@mui/material";
import Button from "react-bootstrap/Button";
import { Controller, useForm } from "react-hook-form";
import { useEffect, useMemo } from "react";
import styles from "./categoriesPage.module.css";

const FALLBACK_PRICE = [0, 500];

function getPriceRange(filterOptions) {
    return Array.isArray(filterOptions?.Price) && filterOptions.Price.length === 2
        ? filterOptions.Price
        : FALLBACK_PRICE;
}

function getInitialFilters(filters, initialCategory, priceRange) {
    return {
        categories: filters?.categories?.length
            ? [...filters.categories]
            : initialCategory
                ? [initialCategory]
                : [],
        skinTypes: [...(filters?.skinTypes ?? [])],
        productTypes: [...(filters?.productTypes ?? [])],
        price: Array.isArray(filters?.price) && filters.price.length === 2
            ? [...filters.price]
            : [...priceRange],
    };
}

function getOptionValue(option) {
    return typeof option === "string" ? option : option?.value ?? "";
}

function getOptionLabel(option) {
    return typeof option === "string" ? option : option?.label ?? option?.value ?? "";
}

export default function CategoryFilters({
    initialCategory,
    filters,
    filterOptions = {},
    onFiltersChange,
    filterStatus = "idle",
    filterError,
}) {
    const priceRange = useMemo(() => getPriceRange(filterOptions), [filterOptions]);
    const checkboxSections = useMemo(() => [
        {
            name: "categories",
            title: "Categories",
            options: Array.isArray(filterOptions?.Categories) ? filterOptions.Categories : [],
        },
        {
            name: "skinTypes",
            title: "Skin Types",
            options: Array.isArray(filterOptions?.SkinTypes) ? filterOptions.SkinTypes : [],
        },
        {
            name: "productTypes",
            title: "Product Types",
            options: Array.isArray(filterOptions?.ProductTypes) ? filterOptions.ProductTypes : [],
        },
    ], [filterOptions]);

    const { control, handleSubmit, reset, getValues } = useForm({
        defaultValues: getInitialFilters(filters, initialCategory, priceRange),
    });

    useEffect(() => {
        reset(getInitialFilters(filters, initialCategory, priceRange));
    }, [filters, initialCategory, priceRange, reset]);

    const applyFilters = (data) => {
        onFiltersChange?.({
            categories: [...(data.categories ?? [])],
            skinTypes: [...(data.skinTypes ?? [])],
            productTypes: [...(data.productTypes ?? [])],
            price: [...(data.price ?? priceRange)],
        });
    };

    const handleClearAll = () => {
        const clearValues = {
            categories: [],
            skinTypes: [],
            productTypes: [],
            price: [...priceRange],
        };

        reset(clearValues);
        applyFilters(clearValues);
    };

    const renderCheckboxSection = ({ name, title, options }) => (
        <details className={styles.filterSection} key={name}>
            <summary className={styles.filterSectionSummary}>
                <h3>{title}</h3>
                <span className={styles.filterToggle} aria-hidden="true" />
            </summary>
            <div className={styles.filterSectionContent}>
                <div className={`${styles.filterSectionInner} ${styles.filterList}`}>
                    {options.map((option) => (
                        <div className={styles.filterListItem} key={getOptionValue(option)}>
                            <Controller
                                name={name}
                                control={control}
                                render={({ field }) => {
                                    const selectedOptions = field.value ?? [];
                                    const optionValue = getOptionValue(option);

                                    return (
                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    checked={selectedOptions.includes(optionValue)}
                                                    onChange={(event) => {
                                                        const nextOptions = event.target.checked
                                                            ? [...selectedOptions, optionValue]
                                                            : selectedOptions.filter((item) => item !== optionValue);

                                                        field.onChange(nextOptions);
                                                        applyFilters({
                                                            ...getValues(),
                                                            [name]: nextOptions,
                                                        });
                                                    }}
                                                />
                                            }
                                            label={getOptionLabel(option)}
                                        />
                                    );
                                }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </details>
    );

    if (filterStatus === "loading") {
        return <div className={styles.categoryFilters}>Loading filter options...</div>;
    }

    if (filterStatus === "failed") {
        return (
            <div className={styles.categoryFilters} role="alert">
                <p>{filterError || "Failed to load filter options"}</p>
            </div>
        );
    }

    return (
        <form className={styles.categoryFilters} onSubmit={handleSubmit(applyFilters)}>
            <div className={styles.filterHead}>
                <span>Filter By</span>
                <Button
                    type="button"
                    variant="link"
                    onClick={handleClearAll}
                    style={{ fontWeight: "400", fontSize: "15px", color: "#111" }}
                >
                    Clear All
                </Button>
            </div>

            <div className={styles.filterGroups}>
                {checkboxSections.map(renderCheckboxSection)}

                <details className={styles.filterSection}>
                    <summary className={styles.filterSectionSummary}>
                        <h3>Price</h3>
                        <span className={styles.filterToggle} aria-hidden="true" />
                    </summary>
                    <div className={styles.filterSectionContent}>
                        <div className={styles.filterSectionInner}>
                            <Controller
                                name="price"
                                control={control}
                                render={({ field }) => {
                                    const currentRange = Array.isArray(field.value)
                                        ? field.value
                                        : priceRange;

                                    return (
                                        <>
                                            <span>
                                                {`$${currentRange[0]} – $${currentRange[1]}`}
                                            </span>
                                            <Slider
                                                value={currentRange}
                                                onChange={(_, value) => {
                                                    field.onChange(value);
                                                    applyFilters({
                                                        ...getValues(),
                                                        price: value,
                                                    });
                                                }}
                                                min={priceRange[0]}
                                                max={priceRange[1]}
                                                valueLabelDisplay="auto"
                                                aria-label="Price range"
                                            />
                                        </>
                                    );
                                }}
                            />
                        </div>
                    </div>
                </details>
            </div>
        </form>
    );
}
