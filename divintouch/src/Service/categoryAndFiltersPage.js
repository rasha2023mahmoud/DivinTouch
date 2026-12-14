import { BASE_URL } from "@/api/baseUrl";
// const apiBaseUrl = BASE_URL.replace(/\/+$/, "");
// categoryPage endPoint 
// async => الدالة بتتعامل مع عملية غير متزامنة.
// fetch => - fetch: بتبعت Request للـ API.
// await => بتستنى وصول الاستجابة قبل ما تكمل.
export async function fetchCategoryData() {
    const response = await fetch(`${BASE_URL}productList`);
    if (!response.ok) {
        throw new Error(
            `Failed to load category (${response.status} ${response.statusText})`
        )
    }
    const data = await response.json(); //هنا بنحول الريسبونس الى جافا سكريبت داتا عشان نتعامل معاها

    // const categoryData = Array.isArray(data) //categoryData لو مش موجودة استخدم  productList استخدمها، وإلا جرّب data Array هنا بنقول لو 
    //     ? data
    //     : data?.productList ?? data?.categoryData;  //null أو undefined العلامة ?? معناها: استخدم القيمة التالية لو القيمة السابقة 

    // if (!Array.isArray(categoryData)) {
    //     throw new Error("Invalid product list response");
    // } كود بديل

    let categoryData;
    // الشرط هنا للزر الخاص في الهيدر اللي بيجمع كل عناصر الكاتيجوري وبيعرضها 
    if (Array.isArray(data)) { // في حين لو كان data عبارة عن Array، استخدمها مباشرةً كـ categoryData. لو مش Array، جرّب تشوف لو فيه productList موجودة، لو موجودة استخدمها كـ categoryData. لو لا، استخدم categoryData من data نفسها.
        categoryData = data;
    } else if (data?.productList) {
        categoryData = data.productList;
    } else {
        categoryData = data?.categoryData ?? []
    }
    if (!Array.isArray(categoryData)) {
        throw new Error("Invalid product list response");
    }

    return { categoryData };   /**
    {} رجوع البيانات  داخل 
    بصورة اوبجيكت
    */
};

// filtersFile endPoint
export async function fetchFilterOptions() {
    try {
        const response = await fetch(`${BASE_URL}filterOptions`); //بنطلب اختيارات الفلتر من الاند بوينت
        if (!response.ok) {
            throw new Error(
                `Failed to load filter options (${response.status} ${response.statusText})`
            );
        }

        const data = await response.json();  //هنا بنحول الريسبونس الى جافا سكريبت داتا عشان نتعامل معاها
        const source = data?.filterOptions ?? data ?? {};  //null أو undefined العلامة ?? معناها: استخدم القيمة التالية لو القيمة السابقة 
        // const normalizeOptions = (options) =>   //إذن normalizeOptions بتحول النصوص إلى Objects. لان هنا اختيارات الفتر عبارة عن حقل وقيمة label and value
        //     (Array.isArray(options) ? options : []).map((option) =>
        //         //العنصر نص ام لا 
        //         typeof option === "string"
        //             ? { label: option, value: option }
        //             : { label: option.label ?? option.value ?? "", value: option.value ?? option.label ?? "" }
        //     );
        // بنتأكد إن priceRanges عبارة عن Array.
        // const priceRanges = Array.isArray(source.priceRanges) ? source.priceRanges : [];
        // const minimumPrice = priceRanges.length
        //     ? Math.min(...priceRanges.map((range) => Number(range.min) || 0))
        //     : 0;
        // const maximumPrice = priceRanges.length
        //     ? Math.max(...priceRanges.map((range) => Number(range.max) || 0))
        //     : 500;
        const priceRange = source.priceRange ?? [];
        const minPrice = Math.min(...priceRange.map((range) => Number(range.min) || 0));
        const maxPrice = Math.max(...priceRange.map((range) => Number(range.max) || 0));


        return {  //شكل رجوع البيانات بعد المعالجة
            filterOptions: {
                // Categories: normalizeOptions(source.categories ?? source.Categories),
                // SkinTypes: normalizeOptions(source.skinTypes ?? source.SkinTypes),
                // ProductTypes: normalizeOptions(source.productsTypes ?? source.productTypes ?? source.ProductTypes),
                // Price: [minimumPrice, maximumPrice],
                Categories: priceRange.Categories ?? [],
                SkinTypes: priceRange.SkinTypes ?? [],
                ProductTypes: priceRange.ProductTypes ?? [],
                Price: priceRange.length ? [minPrice, maxPrice] : [0, 500]
            },
        };
    } catch (error) {
        console.error("Network error or server unreachable:", error);
        throw error;
    }
};


