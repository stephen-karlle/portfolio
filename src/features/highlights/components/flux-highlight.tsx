// "use client";

// import {
//   Activity,
//   CheckCircle,
//   Download01,
//   Plus,
//   RefreshCcw01,
// } from "@untitledui/icons";

// import { DashboardKpiWidgets } from "../dashboard/dashboard-kpi-widgets";
// import { SalesRevenueChart } from "../dashboard/sales-revenue-chart";
// import { TopCategoriesWidget } from "../dashboard/top-categories-chart";

// const mockKpis = [
//   {
//     title: "Total Catalog Items",
//     value: 1420,
//     trend: "+5%",
//     trendDirection: "up",
//     description: "vs last week",
//     chartData: [
//       { day: "S", value: 28 },
//       { day: "M", value: 42 },
//       { day: "T", value: 58 },
//       { day: "W", value: 76 },
//       { day: "T", value: 52 },
//       { day: "F", value: 38 },
//       { day: "S", value: 91 },
//     ],
//     color: "#8b5cf6",
//   },
//   {
//     title: "Pending Inbound",
//     value: 45,
//     trend: "+12%",
//     trendDirection: "up",
//     description: "vs last week",
//     chartData: [
//       { day: "S", value: 65 },
//       { day: "M", value: 72 },
//       { day: "T", value: 42 },
//       { day: "W", value: 51 },
//       { day: "T", value: 48 },
//       { day: "F", value: 43 },
//       { day: "S", value: 58 },
//     ],
//     color: "#f59e0b",
//   },
//   {
//     title: "Pending Outbound",
//     value: 128,
//     trend: "-2%",
//     trendDirection: "down",
//     description: "vs last week",
//     chartData: [
//       { day: "S", value: 32 },
//       { day: "M", value: 44 },
//       { day: "T", value: 51 },
//       { day: "W", value: 63 },
//       { day: "T", value: 68 },
//       { day: "F", value: 73 },
//       { day: "S", value: 84 },
//     ],
//     color: "#3b82f6",
//   },
//   {
//     title: "Inventory Value",
//     value: "$2.4M",
//     trend: "+8%",
//     trendDirection: "up",
//     description: "vs last week",
//     chartData: [
//       { day: "S", value: 70 },
//       { day: "M", value: 84 },
//       { day: "T", value: 76 },
//       { day: "W", value: 45 },
//       { day: "T", value: 38 },
//       { day: "F", value: 24 },
//       { day: "S", value: 31 },
//     ],
//     color: "#10b981",
//   },
// ];

// const mockSalesRevenue = [
//   {
//     name: "Jan",
//     oneTime: 52000,
//     recurring: 28000,
//   },
//   {
//     name: "Feb",
//     oneTime: 68000,
//     recurring: 32000,
//   },
//   {
//     name: "Mar",
//     oneTime: 74000,
//     recurring: 36000,
//   },
//   {
//     name: "Apr",
//     oneTime: 88000,
//     recurring: 42000,
//   },
//   {
//     name: "May",
//     oneTime: 94000,
//     recurring: 46000,
//   },
//   {
//     name: "Jun",
//     oneTime: 62000,
//     recurring: 38000,
//   },
// ];

// const mockCategories = [
//   {
//     name: "Electronics",
//     value: 125000,
//     color: "#22c55e",
//   },
//   {
//     name: "Furniture",
//     value: 85000,
//     color: "#a855f7",
//   },
//   {
//     name: "Apparel",
//     value: 45000,
//     color: "#6366f1",
//   },
//   {
//     name: "Groceries",
//     value: 15000,
//     color: "#10b981",
//   },
// ];

// export default function Flux() {
//   return (
//     <article className="group relative w-full overflow-visible py-8 sm:py-12 md:py-16">
//       {/* ============================================================
//           AMBIENT BACKGROUND
//       ============================================================ */}

//       <div className="pointer-events-none absolute left-1/2 top-1/2 h-[45rem] w-[75rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-400/[0.055] blur-[140px]" />

//       <div className="pointer-events-none absolute left-1/2 top-[20%] h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-indigo-400/[0.035] blur-[120px]" />

//       {/* ============================================================
//           PROJECT INTRO
//       ============================================================ */}

//       <div className="relative z-10 mb-10 flex flex-col items-center text-center sm:mb-12 md:mb-14">
//         <div className="mb-3 flex items-center gap-2">
//           <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.8)]" />

//           <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-gray-500">
//             Inventory Management
//           </span>
//         </div>

//         <h3 className="text-4xl font-semibold tracking-[-0.04em] text-gray-900 sm:text-5xl md:text-6xl">
//           Flux<span className="text-indigo-500">.</span>
//         </h3>

//         <p className="mt-4 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
//           A modern inventory management platform for tracking stock,
//           warehouses, fulfillment, purchasing, and every movement in between.
//         </p>

//         <div className="mt-5 flex flex-wrap justify-center gap-2">
//           {["Next.js", "TypeScript", "PostgreSQL", "Tailwind"].map((tech) => (
//             <span
//               key={tech}
//               className="rounded-full border border-gray-200 bg-white/80 px-3 py-1.5 text-[10px] font-medium text-gray-500 shadow-sm"
//             >
//               {tech}
//             </span>
//           ))}
//         </div>
//       </div>

//       {/* ============================================================
//           PRODUCT MOCKUP
//       ============================================================ */}

//       <div className="relative mx-auto max-w-[1200px]">
//         {/* Main product frame */}
//         <div className="relative w-full rounded-[28px] border border-gray-200/80 bg-gray-50/70 p-5 shadow-[0_30px_80px_-25px_rgba(0,0,0,0.16)] backdrop-blur-sm sm:p-8 md:p-10">
//           {/* Dashboard live badge */}
//           <div className="relative z-20 mb-7 flex justify-center">
//             <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[10px] font-semibold text-gray-700 shadow-sm ring-1 ring-gray-200">
//               <Activity className="h-3.5 w-3.5 text-indigo-500" />
//               Flux Dashboard - Live
//             </div>
//           </div>

//           {/* Dashboard */}
//           <div className="relative h-[470px] w-full overflow-hidden rounded-xl bg-transparent text-left sm:h-[560px] md:h-[600px]">
//             <div className="origin-top scale-[0.72] sm:scale-[0.82] md:scale-[0.88]">
//               <DashboardKpiWidgets kpis={mockKpis} />

//               <div className="mt-6 grid w-full grid-cols-1 gap-6 lg:grid-cols-3">
//                 <div className="lg:col-span-2">
//                   <SalesRevenueChart data={mockSalesRevenue} />
//                 </div>

//                 <div className="lg:col-span-1">
//                   <TopCategoriesWidget categories={mockCategories} />
//                 </div>
//               </div>
//             </div>

//             {/* Fade dashboard at bottom */}
//             <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-36 bg-gradient-to-t from-gray-50/95 via-gray-50/50 to-transparent" />
//           </div>
//         </div>

//         {/* ============================================================
//             FLOATING: ORDER FULFILLED
//         ============================================================ */}

//         <div className="absolute -right-4 top-24 z-30 hidden animate-[bounce_3s_infinite] items-center gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-2xl md:-right-10 md:flex">
//           <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
//             <CheckCircle className="h-5 w-5" />
//           </div>

//           <div>
//             <p className="text-xs font-bold text-gray-900">
//               New Order Fulfilled
//             </p>

//             <p className="text-[10px] text-gray-500">
//               Order #SO-2049 just shipped!
//             </p>
//           </div>
//         </div>

//         {/* ============================================================
//             FLOATING: INVENTORY ALERT
//         ============================================================ */}

//         <div className="absolute -left-4 top-72 z-30 hidden animate-[bounce_4s_infinite_0.5s] items-center gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-2xl lg:-left-10 lg:flex">
//           <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-500">
//             <Activity className="h-5 w-5" />
//           </div>

//           <div>
//             <p className="text-xs font-bold text-gray-900">
//               Inventory Alert
//             </p>

//             <p className="text-[10px] text-gray-500">
//               Auto-restock PO generated
//             </p>
//           </div>
//         </div>

//         {/* ============================================================
//             FLOATING: SMART ACTIONS
//         ============================================================ */}

//         <div className="absolute -left-8 top-[38%] z-30 hidden w-56 animate-[float_4s_ease-in-out_infinite] rounded-2xl border border-gray-100 bg-white p-3 shadow-2xl lg:-left-16 lg:block">
//           <div className="mb-2 border-b border-gray-50 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-gray-400">
//             Flux Smart Actions
//           </div>

//           <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-bold text-gray-700 transition-colors hover:bg-indigo-50 hover:text-indigo-600">
//             <Activity className="h-4 w-4 text-indigo-500" />
//             Forecast Demand
//           </button>

//           <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-bold text-gray-700 transition-colors hover:bg-indigo-50 hover:text-indigo-600">
//             <Plus className="h-4 w-4 text-emerald-500" />
//             Generate Reorder PO
//           </button>

//           <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-bold text-gray-700 transition-colors hover:bg-indigo-50 hover:text-indigo-600">
//             <RefreshCcw01 className="h-4 w-4 text-orange-500" />
//             Optimize Stock Levels
//           </button>
//         </div>

//         {/* ============================================================
//             FLOATING: AI AGENT
//         ============================================================ */}

//         <div className="absolute bottom-20 left-[18%] z-30 hidden animate-pulse flex-col items-start drop-shadow-2xl md:flex">
//           <svg
//             width="32"
//             height="32"
//             viewBox="0 0 24 24"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//             className="text-indigo-500"
//           >
//             <path
//               d="M5.5 3.21V20.8C5.5 21.46 6.22 21.87 6.79 21.52L11.53 18.61H17.5C18.33 18.61 19 17.94 19 17.11V3.21C19 2.38 18.33 1.71 17.5 1.71H7C6.17 1.71 5.5 2.38 5.5 3.21Z"
//               fill="currentColor"
//             />
//             <path
//               d="M5.5 3.21V20.8C5.5 21.46 6.22 21.87 6.79 21.52L11.53 18.61H17.5C18.33 18.61 19 17.94 19 17.11V3.21C19 2.38 18.33 1.71 17.5 1.71H7C6.17 1.71 5.5 2.38 5.5 3.21Z"
//               stroke="white"
//               strokeWidth="2"
//             />
//           </svg>

//           <div className="ml-6 mt-1 rounded-md border border-indigo-400 bg-indigo-500 px-3 py-1.5 text-[11px] font-bold text-white shadow-lg">
//             Flux AI Agent
//           </div>
//         </div>

//         {/* ============================================================
//             FLOATING: QUICK ACTION BAR
//         ============================================================ */}

//         <div className="absolute -bottom-6 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-2 rounded-2xl border border-gray-100 bg-white p-2 shadow-2xl md:flex">
//           <button className="flex items-center gap-2 rounded-xl border-r border-gray-100 px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50">
//             <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500 ring-4 ring-emerald-50" />
//             Live Sync
//           </button>

//           <button className="flex items-center gap-2 rounded-xl border-r border-gray-100 px-4 py-2 text-sm font-bold text-gray-600 hover:bg-gray-50">
//             <RefreshCcw01 className="h-4 w-4 text-gray-400" />
//             Refresh Data
//           </button>

//           <button className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-gray-600 hover:bg-gray-50">
//             <Download01 className="h-4 w-4 text-gray-400" />
//             Export PDF
//           </button>
//         </div>
//       </div>

//       {/* ============================================================
//           PROJECT DETAILS
//       ============================================================ */}

//       <div className="mx-auto mt-20 flex max-w-4xl flex-col gap-4 border-t border-gray-200/70 pt-8 sm:flex-row sm:items-center sm:justify-between">
//         <p className="max-w-2xl text-xs leading-6 text-gray-500 sm:text-sm">
//           Built around real-time stock visibility, warehouse operations,
//           purchase orders, fulfillment, and traceable inventory movements.
//         </p>

//         <div className="flex shrink-0 items-center gap-2 text-[10px] font-medium">
//           <span className="text-indigo-500">Inventory platform</span>
//           <span className="text-gray-300">/</span>
//           <span className="text-gray-400">2026</span>
//         </div>
//       </div>
//     </article>
//   );
// }