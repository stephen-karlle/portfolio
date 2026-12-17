// "use client";

// import Flux from "@/features/highlights/components/flux-highlight";

// const Highlights = () => {
//   return (
//     <section
//       id="highlights"
//       className="
//         relative
//         w-full
//         max-w-7xl
//         mx-auto
//         mt-32
//         px-4
//         sm:px-6
//         lg:px-8
//         overflow-visible
//       "
//     >
//       {/* ============================================================
//           BACKGROUND
//       ============================================================ */}

//       <div
//         className="
//           pointer-events-none
//           absolute
//           left-1/2
//           top-0
//           -translate-x-1/2
//           w-[30rem]
//           sm:w-[45rem]
//           h-[30rem]
//           sm:h-[35rem]
//           rounded-full
//           bg-violet-600/[0.055]
//           blur-[150px]
//         "
//       />

//       {/* ============================================================
//           INTRO
//       ============================================================ */}

//       <div
//         className="
//           relative
//           z-20
//           flex
//           flex-col
//           items-center
//           text-center
//           mb-16
//           md:mb-20
//         "
//       >
//         <div className="flex items-center mb-4">
//           <span
//             className="
//               w-1.5
//               h-1.5
//               rounded-full
//               bg-violet-400
//               shadow-[0_0_12px_rgba(139,92,246,0.8)]
//             "
//           />

//           <p
//             className="
//               ml-2
//               text-[11px]
//               font-medium
//               uppercase
//               tracking-[0.2em]
//               text-gray-500
//             "
//           >
//             Selected Work
//           </p>
//         </div>

//         <h2
//           className="
//             text-4xl
//             sm:text-5xl
//             md:text-6xl
//             font-semibold
//             tracking-[-0.035em]
//             leading-[1.05]
//             bg-clip-text
//             text-transparent
//             bg-gradient-to-b
//             from-gray-100
//             via-gray-200
//             to-gray-500
//           "
//         >
//           Built to stand out.
//         </h2>

//         <p
//           className="
//             mt-5
//             max-w-xl
//             text-sm
//             md:text-base
//             leading-7
//             text-gray-500
//           "
//         >
//           A selection of products and systems I&apos;ve designed and built,
//           each with its own challenges, visual language, and story.
//         </p>
//       </div>

//       {/* ============================================================
//           FLUX
//       ============================================================ */}

//       <div className="relative">
//         <div
//           className="
//             pointer-events-none
//             absolute
//             left-1/2
//             top-0
//             bottom-0
//             -translate-x-1/2
//             w-px
//             bg-gradient-to-b
//             from-transparent
//             via-violet-500/20
//             to-transparent
//             z-0
//           "
//         />

//         <div
//           className="
//             pointer-events-none
//             absolute
//             left-1/2
//             top-0
//             bottom-0
//             -translate-x-1/2
//             w-12
//             sm:w-20
//             bg-violet-500/[0.02]
//             blur-3xl
//             z-0
//           "
//         />

//         <div className="relative z-10">
//           <Flux />
//         </div>
//       </div>

//       {/* ============================================================
//           END
//       ============================================================ */}

//       <div
//         className="
//           relative
//           flex
//           items-center
//           justify-center
//           mt-6
//           sm:mt-8
//           md:mt-10
//           mb-20
//           md:mb-24
//         "
//       >
//         <div
//           className="
//             absolute
//             left-0
//             right-0
//             h-px
//             bg-gradient-to-r
//             from-transparent
//             via-gray-800
//             to-transparent
//           "
//         />

//         <span
//           className="
//             relative
//             bg-background
//             px-5
//             text-[10px]
//             sm:text-xs
//             text-gray-600
//           "
//         >
//           More projects below
//         </span>
//       </div>
//     </section>
//   );
// };

// export default Highlights;