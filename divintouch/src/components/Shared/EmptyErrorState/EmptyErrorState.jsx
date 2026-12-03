// import { motion } from 'framer-motion';
// const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//         opacity: 1,
//         transition: {
//             staggerChildren: 0.18, // تتابع ظهور العناصر بفاصل زمني ناعم
//             delayChildren: 0.1,
//         },
//     },
// };

// const itemVariants = {
//     hidden: { opacity: 0, y: 18 },
//     visible: {
//         opacity: 1,
//         y: 0,
//         transition: {
//             duration: 0.7,
//             ease: [0.22, 1, 0.36, 1], // حركة ناعمة بدون ارتداد حاد
//         },
//     },
// };
// export default function EmptyErrorState({
//     title = 'Pure Skincare, Crafted for Your Natural Glow',
//     subtitle = "Stay tuned for what's coming next with DivinTouch.", }) {
//     return (
//         <motion.section
//             variants={containerVariants}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.2 }}
//             className="rounded-2xl bg-stone-100/80 border border-stone-200/70 px-6 py-20 text-center overflow-hidden"
//         >

//             <motion.h1
//                 variants={itemVariants}
//                 className="text-2xl md:text-4xl font-semibold text-stone-800 max-w-2xl mx-auto leading-snug"
//             >
//                 {title}
//             </motion.h1>

//             <motion.p
//                 variants={itemVariants}
//                 className="mt-4 text-stone-600 max-w-lg mx-auto text-sm md:text-base"
//             >
//                 {subtitle}
//             </motion.p>
//         </motion.section>
//     );
// }
