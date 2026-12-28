// "use client";
// import { useState, useEffect } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import Image from "next/image";

// interface CarouselSlide {
//   letters: string[];
//   title: string;
//   description: string;
//   backgroundImage: string;
// }

// export default function LetterCarousel() {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [isAnimating, setIsAnimating] = useState(false);

//   const slides: CarouselSlide[] = [
//     {
//       letters: ["S", "K", "I", "L", "L"],
//       title: "Skill Assessment",
//       description: "Evaluate your knowledge with our comprehensive skill tests",
//       backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
//     },
//     {
//       letters: ["Q", "U", "I", "Z"],
//       title: "Quiz Excellence",
//       description: "Interactive quizzes designed by industry experts",
//       backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
//     },
//     {
//       letters: ["L", "E", "A", "R", "N"],
//       title: "Learning Journey",
//       description: "Continuous improvement through personalized feedback",
//       backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
//     },
//     {
//       letters: ["H", "I", "R", "E"],
//       title: "Hiring Simplified",
//       description: "Connect verified skills with the right opportunities",
//       backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
//     },
//   ];

//   const nextSlide = () => {
//     if (!isAnimating) {
//       setIsAnimating(true);
//       setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
//       setTimeout(() => setIsAnimating(false), 500);
//     }
//   };

//   const prevSlide = () => {
//     if (!isAnimating) {
//       setIsAnimating(true);
//       setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
//       setTimeout(() => setIsAnimating(false), 500);
//     }
//   };

//   useEffect(() => {
//     const interval = setInterval(() => {
//       nextSlide();
//     }, 5000);

//     return () => clearInterval(interval);
//   }, [currentSlide, isAnimating]);

//   return (
//     <div className="max-w-7xl mx-auto px-6">
//       <div className="relative overflow-hidden rounded-xl bg-white shadow-lg">
//         <div className="relative h-[300px] w-full">
//           {slides.map((slide, index) => (
//             <div
//               key={index}
//               className={`absolute inset-0 w-full h-full transition-all duration-500 ease-in-out ${
//                 index === currentSlide
//                   ? "opacity-100 translate-x-0"
//                   : index < currentSlide
//                   ? "opacity-0 -translate-x-full"
//                   : "opacity-0 translate-x-full"
//               }`}
//             >
//               {/* Background Image with Overlay */}
//               <div className="absolute inset-0 z-0">
//                 <Image
//                   src={slide.backgroundImage || "/placeholder.svg"}
//                   alt={`${slide.title} background`}
//                   fill
//                   className="object-cover"
//                   priority={index === 0}
//                 />
//                 <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"></div>
//               </div>

//               <div className="flex flex-col h-full relative z-10">
//                 {/* Letters row */}
//                 <div className="flex justify-center items-center py-8 gap-4">
//                   {slide.letters.map((letter, letterIndex) => (
//                     <div
//                       key={letterIndex}
//                       className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center bg-gradient-to-br from-[#00418d] to-[#0066cc] text-white text-3xl md:text-4xl font-bold rounded-lg shadow-md transform hover:scale-110 transition-transform"
//                     >
//                       {letter}
//                     </div>
//                   ))}
//                 </div>

//                 {/* Content */}
//                 <div className="text-center px-6 py-4">
//                   <h3 className="text-2xl font-bold text-white mb-2">
//                     {slide.title}
//                   </h3>
//                   <p className="text-white/90">{slide.description}</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Navigation buttons */}
//         <button
//           onClick={prevSlide}
//           className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md z-10"
//           aria-label="Previous slide"
//         >
//           <ChevronLeft className="h-6 w-6 text-[#00418d]" />
//         </button>
//         <button
//           onClick={nextSlide}
//           className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md z-10"
//           aria-label="Next slide"
//         >
//           <ChevronRight className="h-6 w-6 text-[#00418d]" />
//         </button>

//         {/* Indicators */}
//         <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
//           {slides.map((_, index) => (
//             <button
//               key={index}
//               onClick={() => setCurrentSlide(index)}
//               className={`w-2.5 h-2.5 rounded-full transition-all ${
//                 index === currentSlide ? "bg-[#f73e5d] w-8" : "bg-white/70"
//               }`}
//               aria-label={`Go to slide ${index + 1}`}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }






// "use client";

// import { useState, useEffect } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import Image from "next/image";

// interface CarouselSlide {
//   letters: string[];
//   title: string;
//   description: string;
//   backgroundImage: string;
// }

// const slides: CarouselSlide[] = [
//   {
//     letters: ["S", "K", "I", "L", "L"],
//     title: "Skill Assessment",
//     description:
//       "Evaluate your knowledge with our comprehensive skill tests.",
//     backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
//   },
//   {
//     letters: ["Q", "U", "I", "Z"],
//     title: "Quiz Excellence",
//     description:
//       "Interactive quizzes designed by industry experts.",
//     backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
//   },
//   {
//     letters: ["L", "E", "A", "R", "N"],
//     title: "Learning Journey",
//     description:
//       "Continuous improvement through personalized feedback.",
//     backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
//   },
//   {
//     letters: ["H", "I", "R", "E"],
//     title: "Hiring Simplified",
//     description:
//       "Connect verified skills with the right opportunities.",
//     backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
//   },
// ];

// export default function LetterCarousel() {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [isPaused, setIsPaused] = useState(false);

//   const nextSlide = () => {
//     setCurrentSlide((prev) => (prev + 1) % slides.length);
//   };

//   const prevSlide = () => {
//     setCurrentSlide((prev) =>
//       prev === 0 ? slides.length - 1 : prev - 1
//     );
//   };

//   useEffect(() => {
//     if (isPaused) return;

//     const interval = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % slides.length);
//     }, 5000);

//     return () => clearInterval(interval);
//   }, [isPaused]);

//   const activeSlide = slides[currentSlide];

//   return (
//     <section className="w-full px-4 sm:px-6">
//       <div
//         className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-gray-200 bg-[#071a36] shadow-xl"
//         onMouseEnter={() => setIsPaused(true)}
//         onMouseLeave={() => setIsPaused(false)}
//       >
//         {/* Background image */}
//         <div className="absolute inset-0">
//           {slides.map((slide, index) => (
//             <div
//               key={slide.title}
//               className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
//                 currentSlide === index
//                   ? "opacity-100"
//                   : "opacity-0"
//               }`}
//             >
//               <Image
//                 src={slide.backgroundImage}
//                 alt={`${slide.title} background`}
//                 fill
//                 sizes="(max-width: 768px) 100vw, 1024px"
//                 className="object-cover"
//                 priority={index === 0}
//               />
//             </div>
//           ))}

//           <div className="absolute inset-0 bg-gradient-to-r from-[#061a38]/80 via-[#071a36]/65 to-[#061a38]/75" />
//         </div>

//         {/* Slide content */}
//         <div
//           className="relative z-10 flex min-h-[245px] flex-col items-center justify-center px-10 py-8 text-center sm:min-h-[270px] md:min-h-[300px]"
//           aria-live="polite"
//         >
//           {/* Letter boxes */}
//           <div className="mb-6 flex flex-wrap justify-center gap-1.5 sm:gap-3 md:gap-4">
//             {activeSlide.letters.map((letter, index) => (
//               <div
//                 key={`${currentSlide}-${index}`}
//                 className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-gradient-to-br from-[#0873dc] to-[#00418d] text-xl font-extrabold text-white shadow-[0_5px_15px_rgba(0,0,0,0.3)] transition duration-300 hover:-translate-y-2 hover:scale-110 sm:h-14 sm:w-14 sm:text-2xl md:h-16 md:w-16 md:text-3xl"
//               >
//                 {letter}
//               </div>
//             ))}
//           </div>

//           {/* Heading and description */}
//           <h2 className="mb-2 text-xl font-bold tracking-wide text-white sm:text-2xl md:text-3xl">
//             {activeSlide.title}
//           </h2>

//           <p className="max-w-xl text-xs leading-relaxed text-white/90 sm:text-sm md:text-base">
//             {activeSlide.description}
//           </p>
//         </div>

//         {/* Previous button */}
//         <button
//           type="button"
//           onClick={prevSlide}
//           aria-label="Previous slide"
//           className="absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/30 bg-white/90 p-2 text-[#00418d] shadow-lg transition hover:scale-110 hover:bg-white sm:left-4 sm:p-3"
//         >
//           <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
//         </button>

//         {/* Next button */}
//         <button
//           type="button"
//           onClick={nextSlide}
//           aria-label="Next slide"
//           className="absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/30 bg-white/90 p-2 text-[#00418d] shadow-lg transition hover:scale-110 hover:bg-white sm:right-4 sm:p-3"
//         >
//           <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
//         </button>

//         {/* Slide indicators */}
//         <div className="absolute bottom-3 left-0 right-0 z-20 flex justify-center gap-2">
//           {slides.map((slide, index) => (
//             <button
//               key={slide.title}
//               type="button"
//               onClick={() => setCurrentSlide(index)}
//               aria-label={`Go to slide ${index + 1}`}
//               aria-current={currentSlide === index ? "true" : undefined}
//               className={`h-2 rounded-full transition-all duration-300 ${
//                 currentSlide === index
//                   ? "w-8 bg-[#f73e5d]"
//                   : "w-2 bg-white/70 hover:bg-white"
//               }`}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }





// "use client";

// import { useState, useEffect } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import Image from "next/image";

// interface CarouselSlide {
//   letters: string[];
//   title: string;
//   description: string;
//   backgroundImage: string;
// }

// const slides: CarouselSlide[] = [
//   {
//     letters: ["S", "K", "I", "L", "L"],
//     title: "Skill Assessment",
//     description:
//       "Evaluate your knowledge with our comprehensive skill tests.",
//     backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
//   },
//   {
//     letters: ["Q", "U", "I", "Z"],
//     title: "Quiz Excellence",
//     description:
//       "Interactive quizzes designed by industry experts.",
//     backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
//   },
//   {
//     letters: ["L", "E", "A", "R", "N"],
//     title: "Learning Journey",
//     description:
//       "Continuous improvement through personalized feedback.",
//     backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
//   },
//   {
//     letters: ["H", "I", "R", "E"],
//     title: "Hiring Simplified",
//     description:
//       "Connect verified skills with the right opportunities.",
//     backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
//   },
// ];

// export default function LetterCarousel() {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [isPaused, setIsPaused] = useState(false);

//   const nextSlide = () => {
//     setCurrentSlide((prev) => (prev + 1) % slides.length);
//   };

//   const prevSlide = () => {
//     setCurrentSlide((prev) =>
//       prev === 0 ? slides.length - 1 : prev - 1
//     );
//   };

//   useEffect(() => {
//     if (isPaused) return;

//     const interval = setInterval(nextSlide, 5000);

//     return () => clearInterval(interval);
//   }, [isPaused]);

//   return (
//     <section className="w-full px-3 sm:px-6">
//       <div
//         className="relative mx-auto max-w-5xl overflow-hidden rounded-xl border border-gray-200 bg-[#071a36] shadow-lg sm:rounded-2xl"
//         onMouseEnter={() => setIsPaused(true)}
//         onMouseLeave={() => setIsPaused(false)}
//       >
//         {/* Background Images */}
//         <div className="absolute inset-0">
//           {slides.map((slide, index) => (
//             <div
//               key={slide.title}
//               className={`absolute inset-0 transition-opacity duration-700 ${
//                 currentSlide === index
//                   ? "opacity-100"
//                   : "opacity-0"
//               }`}
//             >
//               <Image
//                 src={slide.backgroundImage}
//                 alt={`${slide.title} background`}
//                 fill
//                 sizes="(max-width: 768px) 100vw, 1024px"
//                 className="object-cover"
//                 priority={index === 0}
//               />
//             </div>
//           ))}

//           <div className="absolute inset-0 bg-gradient-to-r from-[#061a38]/80 via-[#071a36]/65 to-[#061a38]/75" />
//         </div>

//         {/* Slide Content */}
//         <div
//           className="relative z-10 flex min-h-[165px] flex-col items-center justify-center px-8 py-5 text-center sm:min-h-[230px] sm:py-7 md:min-h-[280px]"
//           aria-live="polite"
//         >
//           {/* Letters */}
//           <div className="mb-4 flex flex-wrap justify-center gap-1.5 sm:mb-6 sm:gap-3">
//             {slides[currentSlide].letters.map((letter, index) => (
//               <div
//                 key={`${currentSlide}-${index}`}
//                 className="flex h-9 w-9 items-center justify-center rounded-md border border-white/20 bg-gradient-to-br from-[#0873dc] to-[#00418d] text-lg font-extrabold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:scale-110 sm:h-14 sm:w-14 sm:rounded-lg sm:text-2xl md:h-16 md:w-16 md:text-3xl"
//               >
//                 {letter}
//               </div>
//             ))}
//           </div>

//           {/* Title */}
//           <h2 className="mb-1.5 text-base font-bold text-white sm:mb-2 sm:text-2xl md:text-3xl">
//             {slides[currentSlide].title}
//           </h2>

//           {/* Description */}
//           <p className="max-w-xl text-[10px] leading-relaxed text-white/90 sm:text-sm md:text-base">
//             {slides[currentSlide].description}
//           </p>
//         </div>

//         {/* Previous Button */}
//         <button
//           type="button"
//           onClick={prevSlide}
//           aria-label="Previous slide"
//           className="absolute left-1.5 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-1.5 text-[#00418d] shadow-md transition hover:scale-110 hover:bg-white sm:left-4 sm:p-3"
//         >
//           <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
//         </button>

//         {/* Next Button */}
//         <button
//           type="button"
//           onClick={nextSlide}
//           aria-label="Next slide"
//           className="absolute right-1.5 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-1.5 text-[#00418d] shadow-md transition hover:scale-110 hover:bg-white sm:right-4 sm:p-3"
//         >
//           <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
//         </button>

//         {/* Slide Indicators */}
//         <div className="absolute bottom-2 left-0 right-0 z-20 flex justify-center gap-2 sm:bottom-3">
//           {slides.map((slide, index) => (
//             <button
//               key={slide.title}
//               type="button"
//               onClick={() => setCurrentSlide(index)}
//               aria-label={`Go to slide ${index + 1}`}
//               aria-current={currentSlide === index ? "true" : undefined}
//               className={`h-1.5 rounded-full transition-all duration-300 sm:h-2 ${
//                 currentSlide === index
//                   ? "w-6 bg-[#f73e5d] sm:w-8"
//                   : "w-1.5 bg-white/70 hover:bg-white sm:w-2"
//               }`}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }





"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  letters: string[];
  title: string;
  description: string;
  backgroundImage: string;
}

const slides: CarouselSlide[] = [
  {
    letters: ["S", "K", "I", "L", "L"],
    title: "Skill Assessment",
    description: "Evaluate your knowledge with our comprehensive skill tests.",
    backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
  },
  {
    letters: ["Q", "U", "I", "Z"],
    title: "Quiz Excellence",
    description: "Interactive quizzes designed by industry experts.",
    backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
  },
  {
    letters: ["L", "E", "A", "R", "N"],
    title: "Learning Journey",
    description: "Continuous improvement through personalized feedback.",
    backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
  },
  {
    letters: ["H", "I", "R", "E"],
    title: "Hiring Simplified",
    description: "Connect verified skills with the right opportunities.",
    backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <section className="w-full px-3 sm:px-6">
      <div
        className="relative mx-auto max-w-5xl overflow-hidden rounded-xl bg-[#071a36] shadow-lg sm:rounded-2xl"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Background Images */}
        <div className="absolute inset-0">
          {slides.map((slide, index) => (
            <div
              key={slide.title}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                currentSlide === index ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.backgroundImage}
                alt={`${slide.title} background`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1024px"
                className="object-cover"
                priority={index === 0}
              />
            </div>
          ))}

          <div className="absolute inset-0 bg-gradient-to-br from-[#061a38]/85 via-[#071a36]/65 to-[#061a38]/85" />
        </div>

        {/* Slide Content */}
        <div
          className="relative z-10 flex min-h-[185px] flex-col items-center justify-center px-9 py-6 text-center sm:min-h-[235px] sm:px-14 sm:py-8 md:min-h-[280px]"
          aria-live="polite"
        >
          {/* Letters */}
          <div className="mb-4 flex flex-wrap justify-center gap-1.5 sm:mb-5 sm:gap-3">
            {slides[currentSlide].letters.map((letter, index) => (
              <div
                key={`${currentSlide}-${index}`}
                className="flex h-9 w-9 items-center justify-center rounded-md border border-white/20 bg-gradient-to-br from-[#0873dc] to-[#00418d] text-base font-extrabold text-white shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:scale-110 sm:h-14 sm:w-14 sm:rounded-lg sm:text-2xl md:h-16 md:w-16 md:text-3xl"
              >
                {letter}
              </div>
            ))}
          </div>

          {/* Title */}
          <h2 className="mb-2 text-lg font-bold text-white sm:text-2xl md:text-3xl">
            {slides[currentSlide].title}
          </h2>

          {/* Description */}
          <p className="max-w-md text-[11px] leading-relaxed text-white/90 sm:text-sm md:text-base">
            {slides[currentSlide].description}
          </p>
        </div>

        {/* Previous Button */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-1.5 text-[#00418d] shadow-md transition hover:scale-110 hover:bg-white sm:left-4 sm:p-3"
        >
          <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        {/* Next Button */}
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-1.5 text-[#00418d] shadow-md transition hover:scale-110 hover:bg-white sm:right-4 sm:p-3"
        >
          <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-2 left-0 right-0 z-20 flex justify-center gap-2 sm:bottom-3">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={currentSlide === index ? "true" : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 sm:h-2 ${
                currentSlide === index
                  ? "w-7 bg-[#f73e5d] sm:w-8"
                  : "w-1.5 bg-white/70 hover:bg-white sm:w-2"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
