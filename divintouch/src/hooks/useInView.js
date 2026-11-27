import { useEffect, useRef, useState } from 'react';

export function useInView({ rootMargin = '300px' } = {}) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el || inView) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) { setInView(true); io.disconnect(); }
            },
            { rootMargin }          // ابدأ التحميل قبل ما القسم يظهر بـ 300px
        );
        io.observe(el);
        return () => io.disconnect();
    }, [inView, rootMargin]);

    return [ref, inView];
}

// جيب بيانات الأقسام بطلبات متوازية، أو endpoint واحد يرجع بيانات الـ Home كلها.