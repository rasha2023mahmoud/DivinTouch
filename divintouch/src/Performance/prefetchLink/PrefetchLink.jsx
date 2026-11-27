import { Link } from 'react-router-dom';

// دالة بتحمّل الـ chunk مرة واحدة بس (المتصفح بيعمل cache للـ import)
const loaders = {
  '/cart': () => import('../pages/Cart'),
  '/wishlist': () => import('../pages/Wishlist'),
  '/orders': () => import('../pages/Orders'),
  '/checkout': () => import('../pages/Checkout'),
};

export default function PrefetchLink({ to, children, ...props }) {
  const preload = () => loaders[to]?.();
  return (
    <Link
      to={to}
      onMouseEnter={preload}
      onFocus={preload}
      onTouchStart={preload}
      {...props}
    >
      {children}
    </Link>
  );
}