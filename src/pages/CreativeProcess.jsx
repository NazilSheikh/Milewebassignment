 


import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';
import '../index.css'; // ensure Tailwind directives are here

gsap.registerPlugin(ScrollTrigger);

export default function PixelPerfectCreative() {
  const [loadingValue, setLoadingValue] = useState(0);
  const loaderRef = useRef(null);
  const fixedContainerRef = useRef(null);
  const progressFillRef = useRef(null);
  const currentSectionRef = useRef(null);

  useEffect(() => {
    // Simple loading counter animation (0 -> 100) then slide up
    let counter = 0;
    const interval = setInterval(() => {
      counter += Math.random() * 6 + 1;
      if (counter >= 100) counter = 100;
      setLoadingValue(Math.floor(counter));
      if (counter === 100) {
        clearInterval(interval);
        // small delay then animate loader up
        gsap.to(loaderRef.current, {
          y: '-100%',
          duration: 1.2,
          ease: 'power3.inOut',
          delay: 0.4,
          onComplete: () => {
            if (loaderRef.current) loaderRef.current.style.display = 'none';
            // after loader removed init scroll/animations
            initLenisAndGSAP();
          }
        });
      }
    }, 30);

    // fallback: in case images/fonts take longer, initialize Lenis after 3s
    const fallback = setTimeout(() => {
      if (counter < 100) {
        counter = 100;
        setLoadingValue(100);
        gsap.to(loaderRef.current, {
          y: '-100%',
          duration: 1.2,
          ease: 'power3.inOut',
          onComplete: () => {
            if (loaderRef.current) loaderRef.current.style.display = 'none';
            initLenisAndGSAP();
          }
        });
      }
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(fallback);
    };
  }, []);

  function initLenisAndGSAP() {
    // Lenis smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      direction: 'vertical'
    });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    // Basic scroll trigger to set progress and section
    ScrollTrigger.create({
      trigger: '.fixed-section',
      start: 'top top',
      end: 'bottom bottom',
      pin: '.fixed-container',
      onUpdate: (self) => {
        const section = Math.min(9, Math.floor(self.progress * 10));
        if (currentSectionRef.current) currentSectionRef.current.textContent = String(section + 1).padStart(2, '0');
        if (progressFillRef.current) {
          progressFillRef.current.style.width = `${(section / 9) * 100}%`;
        }

        // set active classes for lists and featured
        document.querySelectorAll('.artist').forEach((el, i) => el.classList.toggle('active', i === section));
        document.querySelectorAll('.category').forEach((el, i) => el.classList.toggle('active', i === section));
        document.querySelectorAll('.featured-content').forEach((el, i) => el.classList.toggle('active', i === section));

        // update background opacity
        document.querySelectorAll('.background-image').forEach((bg, i) => {
          gsap.to(bg, { opacity: i === section ? 1 : 0, duration: 1.1, ease: 'power2.out' });
        });
      }
    });
  }

  const leftItems = [
    'Silence',
    'Meditation',
    'Intuition',
    'Authenticity',
    'Presence',
    'Listening',
    'Curiosity',
    'Patience',
    'Surrender',
    'Simplicity'
  ];

  const rightItems = [
    'Reduction',
    'Essence',
    'Space',
    'Resonance',
    'Truth',
    'Feeling',
    'Clarity',
    'Emptiness',
    'Awareness',
    'Minimalism'
  ];

  const featuredItems = [
    'Creative Elements',
    'Inner Stillness',
    'Deep Knowing',
    'True Expression',
    'Now Moment',
    'Deep Attention',
    'Open Exploration',
    'Calm Waiting',
    'Let Go Control',
    'Pure Essence'
  ];

  return (
    <div className="min-h-screen scroll-container relative bg-white overflow-x-hidden">
      {/* Loader overlay */}
      <div
        ref={loaderRef}
        className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-white text-black z-[9999] text-2xl font-sans"
      >
        <div className="flex items-center gap-3">
          <div>Loading</div>
          <div className="font-mono">[{String(loadingValue).padStart(2, '0')}]</div>
        </div>
      </div>

      {/* Debug info hidden by default */}
      <div className="debug-info fixed bottom-4 right-4 bg-white/70 text-black p-2 text-xs z-50 hidden">Debug</div>

      {/* Fixed scroll section */}
      <div className="fixed-section relative h-[1100vh] bg-white">
        <div ref={fixedContainerRef} className="fixed-container sticky top-0 left-0 w-full h-screen overflow-hidden">
          {/* Background images (stacked) */}
          <div className="background-container absolute inset-0 z-0 overflow-hidden bg-black">
            {[1,2,3,4,5,6,7,8,9,10].map((n, i) => (
              <img
                key={n}
                src={`https://assets.codepen.io/7558/flame-glow-blur-00${n}.jpg`}
                alt={`bg-${n}`}
                className={`background-image absolute top-[-10%] left-0 w-full h-[120%] object-cover opacity-0 filter brightness-90 transition-opacity duration-700`}
                style={{ zIndex: i === 0 ? 2 : 1 }}
              />
            ))}
          </div>

          {/* Grid container */}
          <div className="grid-container relative z-10 h-full grid grid-cols-12 gap-4 px-8">
            {/* Header */}
            <header className="col-span-12 pt-[5vh] text-center leading-[0.8] text-[10vw] text-[rgba(245,245,245,0.9)]">
              <div className="header-row">THE CREATIVE</div>
              <div className="header-row">PROCESS</div>
            </header>

            {/* Content area (centered vertically) */}
            <main className="col-span-12 absolute top-1/2 left-0 transform -translate-y-1/2 w-full px-8 flex items-center justify-between">
              <aside id="left-column" className="left-column w-2/5 text-left flex flex-col gap-1">
                {leftItems.map((text, i) => (
                  <div
                    key={text}
                    className={`artist relative text-[0.9rem] leading-6 text-[rgba(245,245,245,0.85)] opacity-30 cursor-pointer transition-all`}
                  >
                    {i === 0 && <span className="absolute left-[-20px] top-[8px] text-[12px]">•</span>}
                    {text.toUpperCase()}
                  </div>
                ))}
              </aside>

              <section id="featured" className="featured w-1/5 flex justify-center items-center relative h-[10vh]">
                {featuredItems.map((t, i) => (
                  <div key={t} className={`featured-content absolute inset-0 flex items-center justify-center opacity-0 invisible`}> 
                    <h3 className="text-[1.5vw] text-[rgba(245,245,245,0.95)] tracking-wider whitespace-nowrap">{t.toUpperCase()}</h3>
                  </div>
                ))}
              </section>

              <aside id="right-column" className="right-column w-2/5 text-right flex flex-col gap-1">
                {rightItems.map((text, i) => (
                  <div
                    key={text}
                    className={`category relative text-[0.9rem] leading-6 text-[rgba(245,245,245,0.85)] opacity-30 cursor-pointer transition-all`}
                  >
                    {text.toUpperCase()}{i === 0 && <span className="absolute right-[-20px] top-[8px] text-[12px]">•</span>}
                  </div>
                ))}
              </aside>
            </main>

            {/* Footer */}
            <footer id="footer" className="col-span-12 pb-[5vh] text-center text-[10vw] leading-[0.8] text-[rgba(245,245,245,0.9)] mt-auto">
              <div>BEYOND</div>
              <div>THINKING</div>

              <div className="progress-indicator mx-auto mt-6 relative w-[320px] h-[1px] bg-[rgba(245,245,245,0.25)]">
                <div ref={progressFillRef} id="progress-fill" className="progress-fill absolute top-0 left-0 h-full bg-[rgba(245,245,245,0.95)] w-0 transition-all"></div>
                <div className="progress-numbers absolute top-0 left-0 right-0 flex justify-between text-[14px] -translate-y-1/2 mx-[-25px]">
                  <span ref={currentSectionRef} id="current-section">01</span>
                  <span id="total-sections">10</span>
                </div>
              </div>
            </footer>

          </div>
        </div>
      </div>

      {/* End section */}
      <div className="end-section h-screen flex items-center justify-center bg-white">
        <p className="fin rotate-90 sticky top-1/2 text-black text-2xl">fin</p>
      </div>

      {/* minimal inline styles to mimic original CSS not covered by Tailwind */}
      <style>{`
        .background-container { background-color: #000; }
        .background-image { top: -10%; height: 120%; }
        .artist.loaded, .category.loaded { opacity: 0.3; transform: translateY(0); }
        .artist.active { opacity: 1; transform: translateX(10px); padding-left: 15px; }
        .category.active { opacity: 1; transform: translateX(-10px); padding-right: 15px; }
        .featured-content.active { opacity: 1 !important; visibility: visible !important; }
        .featured-content { opacity:0; visibility:hidden; }
        .progress-fill { transition: width 0.3s cubic-bezier(0.65, 0, 0.35, 1); }
        .header-row, .footer div { font-weight: 500; }
        .left-column .artist, .right-column .category { text-transform: uppercase; }
      `}</style>
    </div>
  );
}







// import React, { useEffect, useRef, useState } from 'react';
// import gsap from 'gsap';
// import ScrollTrigger from 'gsap/ScrollTrigger';
// import ScrollToPlugin from 'gsap/ScrollToPlugin';
// import Lenis from '@studio-freight/lenis';
// import '../index.css'; // ensure Tailwind directives are here

// gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// export default function PixelPerfectCreative() {
//   const [loadingValue, setLoadingValue] = useState(0);
//   const loaderRef = useRef(null);
//   const fixedContainerRef = useRef(null);
//   const progressFillRef = useRef(null);
//   const currentSectionRef = useRef(null);

//   useEffect(() => {
//     let counter = 0;
//     const interval = setInterval(() => {
//       counter += Math.random() * 6 + 1;
//       if (counter >= 100) counter = 100;
//       setLoadingValue(Math.floor(counter));
//       if (counter === 100) {
//         clearInterval(interval);
//         gsap.to(loaderRef.current, {
//           y: '-100%',
//           duration: 1.2,
//           ease: 'power3.inOut',
//           delay: 0.4,
//           onComplete: () => {
//             if (loaderRef.current) loaderRef.current.style.display = 'none';
//             initLenisAndGSAP();
//           }
//         });
//       }
//     }, 30);

//     const fallback = setTimeout(() => {
//       if (counter < 100) {
//         counter = 100;
//         setLoadingValue(100);
//         gsap.to(loaderRef.current, {
//           y: '-100%',
//           duration: 1.2,
//           ease: 'power3.inOut',
//           onComplete: () => {
//             if (loaderRef.current) loaderRef.current.style.display = 'none';
//             initLenisAndGSAP();
//           }
//         });
//       }
//     }, 3000);

//     return () => {
//       clearInterval(interval);
//       clearTimeout(fallback);
//     };
//   }, []);

//   function initLenisAndGSAP() {
//     const lenis = new Lenis({
//       duration: 0.8,
//       easing: (t) => 1 - Math.pow(1 - t, 3),
//       smooth: true,
//       direction: 'vertical'
//     });
// let lastProgress = 0;
// let scrollDirection = 0; // +1 = down, -1 = up

//     lenis.on('scroll', ScrollTrigger.update);
//     gsap.ticker.add((time) => {
//       lenis.raf(time * 1000);
//     });

//     // ScrollTrigger.create({
//     //   trigger: '.fixed-section',
//     //   start: 'top top',
//     //   end: 'bottom bottom',
//     //   pin: '.fixed-container',
//     //   onUpdate: (self) => {
//     //     const section = Math.min(9, Math.floor(self.progress * 10));
//     //     if (currentSectionRef.current) currentSectionRef.current.textContent = String(section + 1).padStart(2, '0');
//     //     if (progressFillRef.current) {
//     //       progressFillRef.current.style.width = `${(section / 9) * 100}%`;
//     //     }

//     //     document.querySelectorAll('.artist').forEach((el, i) => el.classList.toggle('active', i === section));
//     //     document.querySelectorAll('.category').forEach((el, i) => el.classList.toggle('active', i === section));
//     //     document.querySelectorAll('.featured-content').forEach((el, i) => el.classList.toggle('active', i === section));

//     //     document.querySelectorAll('.background-image').forEach((bg, i) => {
//     //       gsap.to(bg, {
//     //         opacity: i === section ? 1 : 0,
//     //         zIndex: i === section ? 2 : 1,
//     //         y: 0,
//     //         duration: 0.5,
//     //         ease: 'power2.out',
//     //       });
//     //     });
//     //   }
//     // });

//     // ScrollTrigger.create({
//     //   trigger: '.fixed-section',
//     //   start: 'top top',
//     //   end: 'bottom bottom',
//     //   onRelease: (self) => {
//     //     const section = Math.round(self.progress * 9);
//     //     const scrollY = section * window.innerHeight * 1.1;
//     //     gsap.to(window, { scrollTo: scrollY, duration: 0.6, ease: 'power2.out' });
//     //   },
//     // });

//     ScrollTrigger.create({
//   trigger: '.fixed-section',
//   start: 'top top',
//   end: 'bottom bottom',
//   pin: '.fixed-container',
//   onUpdate: (self) => {
//     const progress = self.progress;
//     const delta = progress - lastProgress;
//     scrollDirection = delta > 0 ? 1 : -1;
//     const scrollSpeed = Math.abs(delta) * 200; // adjust multiplier for stronger reaction

//     const section = Math.min(9, Math.floor(progress * 10));
//     if (currentSectionRef.current)
//       currentSectionRef.current.textContent = String(section + 1).padStart(2, '0');
//     if (progressFillRef.current)
//       progressFillRef.current.style.width = `${(section / 9) * 100}%`;

//     // Update active states
//     document.querySelectorAll('.artist').forEach((el, i) => el.classList.toggle('active', i === section));
//     document.querySelectorAll('.category').forEach((el, i) => el.classList.toggle('active', i === section));
//     document.querySelectorAll('.featured-content').forEach((el, i) => el.classList.toggle('active', i === section));

//     // Responsive image motion
//     document.querySelectorAll('.background-image').forEach((bg, i) => {
//       const targetY = i === section ? 0 : scrollDirection * 40; // moves up/down slightly
//       gsap.to(bg, {
//         opacity: i === section ? 1 : 0,
//         y: targetY,
//         duration: Math.max(0.2, 0.8 - scrollSpeed / 50), // dynamic duration
//         ease: 'power3.out',
//       });
//     });

//     lastProgress = progress;
//   },
// });


// }

//   const leftItems = [
//     'Silence', 'Meditation', 'Intuition', 'Authenticity', 'Presence', 'Listening', 'Curiosity', 'Patience', 'Surrender', 'Simplicity'
//   ];
//   const rightItems = [
//     'Reduction', 'Essence', 'Space', 'Resonance', 'Truth', 'Feeling', 'Clarity', 'Emptiness', 'Awareness', 'Minimalism'
//   ];
//   const featuredItems = [
//     'Creative Elements', 'Inner Stillness', 'Deep Knowing', 'True Expression', 'Now Moment', 'Deep Attention', 'Open Exploration', 'Calm Waiting', 'Let Go Control', 'Pure Essence'
//   ];

//   return (
//     <div className="min-h-screen scroll-container relative bg-white overflow-x-hidden">
//       <div ref={loaderRef} className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-white text-black z-[9999] text-2xl font-sans">
//         <div className="flex items-center gap-3">
//           <div>Loading</div>
//           <div className="font-mono">[{String(loadingValue).padStart(2, '0')}]</div>
//         </div>
//       </div>

//       <div className="fixed-section relative h-[1100vh] bg-white">
//         <div ref={fixedContainerRef} className="fixed-container sticky top-0 left-0 w-full h-screen overflow-hidden">
//           <div className="background-container absolute inset-0 z-0 overflow-hidden bg-black">
//             {[1,2,3,4,5,6,7,8,9,10].map((n, i) => (
//               <img
//                 key={n}
//                 src={`https://assets.codepen.io/7558/flame-glow-blur-00${n}.jpg`}
//                 alt={`bg-${n}`}
//                 className={`background-image absolute top-[-10%] left-0 w-full h-[120%] object-cover opacity-0 filter brightness-90 transition-opacity duration-700`}
//                 style={{ zIndex: i === 0 ? 2 : 1 }}
//               />
//             ))}
//           </div>

//           <div className="grid-container relative z-10 h-full grid grid-cols-12 gap-4 px-8">
//             <header className="col-span-12 pt-[5vh] text-center leading-[0.8] text-[10vw] text-[rgba(245,245,245,0.9)]">
//               <div className="header-row">THE CREATIVE</div>
//               <div className="header-row">PROCESS</div>
//             </header>

//             <main className="col-span-12 absolute top-1/2 left-0 transform -translate-y-1/2 w-full px-8 flex items-center justify-between">
//               <aside id="left-column" className="left-column w-2/5 text-left flex flex-col gap-1">
//                 {leftItems.map((text, i) => (
//                   <div key={text} className={`artist relative text-[0.9rem] leading-6 text-[rgba(245,245,245,0.85)] opacity-30 cursor-pointer transition-all`}>
//                     {i === 0 && <span className="absolute left-[-20px] top-[8px] text-[12px]">•</span>}
//                     {text.toUpperCase()}
//                   </div>
//                 ))}
//               </aside>

//               <section id="featured" className="featured w-1/5 flex justify-center items-center relative h-[10vh]">
//                 {featuredItems.map((t, i) => (
//                   <div key={t} className={`featured-content absolute inset-0 flex items-center justify-center opacity-0 invisible`}> 
//                     <h3 className="text-[1.5vw] text-[rgba(245,245,245,0.95)] tracking-wider whitespace-nowrap">{t.toUpperCase()}</h3>
//                   </div>
//                 ))}
//               </section>

//               <aside id="right-column" className="right-column w-2/5 text-right flex flex-col gap-1">
//                 {rightItems.map((text, i) => (
//                   <div key={text} className={`category relative text-[0.9rem] leading-6 text-[rgba(245,245,245,0.85)] opacity-30 cursor-pointer transition-all`}>
//                     {text.toUpperCase()}{i === 0 && <span className="absolute right-[-20px] top-[8px] text-[12px]">•</span>}
//                   </div>
//                 ))}
//               </aside>
//             </main>

//             <footer id="footer" className="col-span-12 pb-[5vh] text-center text-[10vw] leading-[0.8] text-[rgba(245,245,245,0.9)] mt-auto">
//               <div>BEYOND</div>
//               <div>THINKING</div>
//               <div className="progress-indicator mx-auto mt-6 relative w-[320px] h-[1px] bg-[rgba(245,245,245,0.25)]">
//                 <div ref={progressFillRef} id="progress-fill" className="progress-fill absolute top-0 left-0 h-full bg-[rgba(245,245,245,0.95)] w-0 transition-all"></div>
//                 <div className="progress-numbers absolute top-0 left-0 right-0 flex justify-between text-[14px] -translate-y-1/2 mx-[-25px]">
//                   <span ref={currentSectionRef} id="current-section">01</span>
//                   <span id="total-sections">10</span>
//                 </div>
//               </div>
//             </footer>
//           </div>
//         </div>
//       </div>

//       <div className="end-section h-screen flex items-center justify-center bg-white">
//         <p className="fin rotate-90 sticky top-1/2 text-black text-2xl">fin</p>
//       </div>

//       <style>{`
//         .background-container { background-color: #000; }
//         .background-image { top: -10%; height: 120%; }
//         .artist.active { opacity: 1; transform: translateX(10px); padding-left: 15px; }
//         .category.active { opacity: 1; transform: translateX(-10px); padding-right: 15px; }
//         .featured-content.active { opacity: 1 !important; visibility: visible !important; }
//         .featured-content { opacity:0; visibility:hidden; }
//         .progress-fill { transition: width 0.3s cubic-bezier(0.65, 0, 0.35, 1); }
//         .header-row, .footer div { font-weight: 500; }
//         .left-column .artist, .right-column .category { text-transform: uppercase; }
//       `}</style>
//     </div>
//   );
// }







// import React, { useEffect, useRef, useState } from 'react';
// import gsap from 'gsap';
// import ScrollTrigger from 'gsap/ScrollTrigger';
// import ScrollToPlugin from 'gsap/ScrollToPlugin';
// import Lenis from '@studio-freight/lenis';
// import '../index.css'; // ensure Tailwind directives are here

// gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// export default function PixelPerfectCreative() {
//   const [loadingValue, setLoadingValue] = useState(0);
//   const loaderRef = useRef(null);
//   const fixedContainerRef = useRef(null);
//   const progressFillRef = useRef(null);
//   const currentSectionRef = useRef(null);

//   useEffect(() => {
//     let counter = 0;
//     const interval = setInterval(() => {
//       counter += Math.random() * 6 + 1;
//       if (counter >= 100) counter = 100;
//       setLoadingValue(Math.floor(counter));
//       if (counter === 100) {
//         clearInterval(interval);
//         gsap.to(loaderRef.current, {
//           y: '-100%',
//           duration: 1.2,
//           ease: 'power3.inOut',
//           delay: 0.4,
//           onComplete: () => {
//             if (loaderRef.current) loaderRef.current.style.display = 'none';
//             initLenisAndGSAP();
//           }
//         });
//       }
//     }, 30);

//     const fallback = setTimeout(() => {
//       if (counter < 100) {
//         counter = 100;
//         setLoadingValue(100);
//         gsap.to(loaderRef.current, {
//           y: '-100%',
//           duration: 1.2,
//           ease: 'power3.inOut',
//           onComplete: () => {
//             if (loaderRef.current) loaderRef.current.style.display = 'none';
//             initLenisAndGSAP();
//           }
//         });
//       }
//     }, 3000);

//     return () => {
//       clearInterval(interval);
//       clearTimeout(fallback);
//     };
//   }, []);

// //   function initLenisAndGSAP() {
// //     const lenis = new Lenis({
// //       duration: 0.8,
// //       easing: (t) => 1 - Math.pow(1 - t, 3),
// //       smooth: true,
// //       direction: 'vertical'
// //     });

// //     let lastProgress = 0;
// //     let isAnimating = false;
// //     let currentSection = 0;

// //     lenis.on('scroll', ScrollTrigger.update);
// //     gsap.ticker.add((time) => {
// //       lenis.raf(time * 1000);
// //     });

// //     ScrollTrigger.create({
// //       trigger: '.fixed-section',
// //       start: 'top top',
// //       end: 'bottom bottom',
// //       pin: '.fixed-container',
// //       onUpdate: (self) => {
// //         if (isAnimating) return;

// //         const progress = self.progress;
// //         const scrollDir = progress > lastProgress ? 1 : -1;
// //         const newSection = Math.min(9, Math.floor(progress * 10));

// //         if (newSection !== currentSection) {
// //           isAnimating = true;
// //           const prevSection = currentSection;
// //           currentSection = newSection;

// //           if (currentSectionRef.current)
// //             currentSectionRef.current.textContent = String(currentSection + 1).padStart(2, '0');
// //           if (progressFillRef.current)
// //             progressFillRef.current.style.width = `${(currentSection / 9) * 100}%`;

// //           const backgrounds = document.querySelectorAll('.background-image');
// //           backgrounds.forEach((bg) => bg.classList.remove('active', 'previous'));

// //           const currentBg = backgrounds[currentSection];
// //           const prevBg = backgrounds[prevSection];

// //           if (prevBg) {
// //             prevBg.classList.add('previous');
// //             gsap.to(prevBg, {
// //               opacity: 0,
// //               duration: 0.8,
// //               ease: 'power3.inOut',
// //             });
// //           }

// //           if (currentBg) {
// //             currentBg.classList.add('active');
// //             gsap.fromTo(
// //               currentBg,
// //               {
// //                 clipPath: scrollDir === 1 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)',
// //                 opacity: 1,
// //               },
// //               {
// //                 clipPath: 'inset(0 0 0 0)',
// //                 duration: 0.8,
// //                 ease: 'power3.inOut',
// //                 onComplete: () => {
// //                   if (prevBg) gsap.set(prevBg, { opacity: 0 });
// //                   isAnimating = false;
// //                 },
// //               }
// //             );
// //           }

// //           document.querySelectorAll('.artist').forEach((el, i) => el.classList.toggle('active', i === currentSection));
// //           document.querySelectorAll('.category').forEach((el, i) => el.classList.toggle('active', i === currentSection));
// //           document.querySelectorAll('.featured-content').forEach((el, i) => el.classList.toggle('active', i === currentSection));
// //         }

// //         lastProgress = progress;
// //       },
// //     });
// //   }


// function initLenisAndGSAP() {
//   const lenis = new Lenis({
//     duration: 1,
//     easing: (t) => 1 - Math.pow(1 - t, 3),
//     smooth: true,
//     direction: 'vertical',
//   });

//   let currentSection = 0;
//   let lastProgress = 0;
//   let isAnimating = false;

//   lenis.on('scroll', ScrollTrigger.update);
//   gsap.ticker.add((time) => lenis.raf(time * 1000));

//   // 🔹 INITIAL SHUTTER OPEN EFFECT
//   const firstImage = document.querySelector('.background-image');
//   if (firstImage) {
//     gsap.set(firstImage, { opacity: 1, clipPath: 'inset(100% 0 0 0)' });
//     gsap.to(firstImage, {
//       clipPath: 'inset(0% 0 0 0)',
//       duration: 1.2,
//       ease: 'power3.inOut',
//     });
//   }

//   // 🔹 MAIN SCROLL EFFECT
//   ScrollTrigger.create({
//     trigger: '.fixed-section',
//     start: 'top top',
//     end: 'bottom bottom',
//     pin: '.fixed-container',
//     scrub: true,
//     onUpdate: (self) => {
//       if (isAnimating) return;

//       const progress = self.progress;
//       const scrollDir = progress > lastProgress ? 1 : -1; // 1 = down, -1 = up
//       const newSection = Math.min(9, Math.floor(progress * 10));

//       if (newSection !== currentSection) {
//         isAnimating = true;
//         const prevSection = currentSection;
//         currentSection = newSection;

//         if (currentSectionRef.current)
//           currentSectionRef.current.textContent = String(currentSection + 1).padStart(2, '0');
//         if (progressFillRef.current)
//           progressFillRef.current.style.width = `${(currentSection / 9) * 100}%`;

//         const backgrounds = document.querySelectorAll('.background-image');
//         const prevBg = backgrounds[prevSection];
//         const currentBg = backgrounds[currentSection];

//         // Reset all
//         backgrounds.forEach((bg) => gsap.set(bg, { zIndex: 0 }));

//         // if (currentBg) {
//         //   gsap.set(currentBg, { zIndex: 2, opacity: 1 });
//         //   gsap.fromTo(
//         //     currentBg,
//         //     {
//         //       clipPath: scrollDir === 1 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)',
//         //     },
//         //     {
//         //       clipPath: 'inset(0 0 0 0)',
//         //       duration: 1,
//         //       ease: 'power3.inOut',
//         //     }
//         //   );
//         // }
// // if (currentBg) {
// //   gsap.set(currentBg, { zIndex: 2, opacity: 1 });
// //   gsap.fromTo(
// //     currentBg,
// //     {
// //       clipPath: scrollDir === 1 ? 'inset(95% 0 0 0)' : 'inset(0 0 95% 0)', // start almost closed (5% open)
// //     },
// //     {
// //       clipPath: 'inset(0 0 0 0)',
// //       duration: 0.9,
// //       ease: 'power3.inOut',
// //     }
// //   );
// // }
// //         // if (prevBg) {
// //         //   gsap.set(prevBg, { zIndex: 1 });
// //         //   gsap.to(prevBg, {
// //         //     clipPath: scrollDir === 1 ? 'inset(0 0 100% 0)' : 'inset(100% 0 0 0)',
// //         //     duration: 1,
// //         //     ease: 'power3.inOut',
// //         //     onComplete: () => {
// //         //       gsap.set(prevBg, { opacity: 0 });
// //         //       isAnimating = false;
// //         //     },
// //         //   });
// //         // }

// //         if (prevBg) {
// //   gsap.set(prevBg, { zIndex: 1, opacity: 1 });
// //   gsap.to(prevBg, {
// //     clipPath: scrollDir === 1 ? 'inset(0 0 105% 0)' : 'inset(105% 0 0 0)', // close a bit beyond fully shut for overlap
// //     duration: 0.9,
// //     ease: 'power3.inOut',
// //     onComplete: () => {
// //       gsap.set(prevBg, { opacity: 0 });
// //       isAnimating = false;
// //     },
// //   });
// // }


// if (currentBg) {
//   gsap.set(currentBg, { zIndex: 2, opacity: 1 });
//   gsap.fromTo(
//     currentBg,
//     {
//       clipPath: scrollDir === 1 ? 'inset(96% 0 0 0)' : 'inset(0 0 96% 0)',
//     },
//     {
//       clipPath: 'inset(0 0 0 0)',
//       duration: 0.7, // faster opening
//       ease: 'power2.out', // quicker reveal
//       delay: 0.15, // slight overlap so black barely shows
//     }
//   );
// }

// if (prevBg) {
//   gsap.set(prevBg, { zIndex: 1, opacity: 1 });
//   gsap.to(prevBg, {
//     clipPath: scrollDir === 1 ? 'inset(0 0 104% 0)' : 'inset(104% 0 0 0)',
//     duration: 0.7, // faster closing
//     ease: 'power2.in',
//     onComplete: () => {
//       gsap.set(prevBg, { opacity: 0 });
//       isAnimating = false;
//     },
//   });
// }



//         // Sync text columns
//         document.querySelectorAll('.artist').forEach((el, i) => el.classList.toggle('active', i === currentSection));
//         document.querySelectorAll('.category').forEach((el, i) => el.classList.toggle('active', i === currentSection));
//         document.querySelectorAll('.featured-content').forEach((el, i) => el.classList.toggle('active', i === currentSection));
//       }

//       lastProgress = progress;
//     },
//   });
// }

//   const leftItems = [
//     'Silence', 'Meditation', 'Intuition', 'Authenticity', 'Presence', 'Listening', 'Curiosity', 'Patience', 'Surrender', 'Simplicity'
//   ];
//   const rightItems = [
//     'Reduction', 'Essence', 'Space', 'Resonance', 'Truth', 'Feeling', 'Clarity', 'Emptiness', 'Awareness', 'Minimalism'
//   ];
//   const featuredItems = [
//     'Creative Elements', 'Inner Stillness', 'Deep Knowing', 'True Expression', 'Now Moment', 'Deep Attention', 'Open Exploration', 'Calm Waiting', 'Let Go Control', 'Pure Essence'
//   ];

//   return (
//     <div className="min-h-screen scroll-container relative bg-white overflow-x-hidden">
//       <div ref={loaderRef} className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-white text-black z-[9999] text-2xl font-sans">
//         <div className="flex items-center gap-3">
//           <div>Loading</div>
//           <div className="font-mono">[{String(loadingValue).padStart(2, '0')}]</div>
//         </div>
//       </div>

//       <div className="fixed-section relative h-[1100vh] bg-white">
//         <div ref={fixedContainerRef} className="fixed-container sticky top-0 left-0 w-full h-screen overflow-hidden">
//           <div className="background-container absolute inset-0 z-0 overflow-hidden bg-black">
//             {[1,2,3,4,5,6,7,8,9,10].map((n, i) => (
//               <img
//                 key={n}
//                 src={`https://assets.codepen.io/7558/flame-glow-blur-00${n}.jpg`}
//                 alt={`bg-${n}`}
//                 className={`background-image absolute top-[-10%] left-0 w-full h-[120%] object-cover opacity-0 filter brightness-90 transition-opacity duration-700`}
//                 style={{ zIndex: i === 0 ? 2 : 1 }}
//               />
//             ))}
//           </div>

//           <div className="grid-container relative z-10 h-full grid grid-cols-12 gap-4 px-8">
//             <header className="col-span-12 pt-[5vh] text-center leading-[0.8] text-[10vw] text-[rgba(245,245,245,0.9)]">
//               <div className="header-row">THE CREATIVE</div>
//               <div className="header-row">PROCESS</div>
//             </header>

//             <main className="col-span-12 absolute top-1/2 left-0 transform -translate-y-1/2 w-full px-8 flex items-center justify-between">
//               <aside id="left-column" className="left-column w-2/5 text-left flex flex-col gap-1">
//                 {leftItems.map((text, i) => (
//                   <div key={text} className={`artist relative text-[0.9rem] leading-6 text-[rgba(245,245,245,0.85)] opacity-30 cursor-pointer transition-all`}>
//                     {i === 0 && <span className="absolute left-[-20px] top-[8px] text-[12px]">•</span>}
//                     {text.toUpperCase()}
//                   </div>
//                 ))}
//               </aside>

//               <section id="featured" className="featured w-1/5 flex justify-center items-center relative h-[10vh]">
//                 {featuredItems.map((t, i) => (
//                   <div key={t} className={`featured-content absolute inset-0 flex items-center justify-center opacity-0 invisible`}> 
//                     <h3 className="text-[1.5vw] text-[rgba(245,245,245,0.95)] tracking-wider whitespace-nowrap">{t.toUpperCase()}</h3>
//                   </div>
//                 ))}
//               </section>

//               <aside id="right-column" className="right-column w-2/5 text-right flex flex-col gap-1">
//                 {rightItems.map((text, i) => (
//                   <div key={text} className={`category relative text-[0.9rem] leading-6 text-[rgba(245,245,245,0.85)] opacity-30 cursor-pointer transition-all`}>
//                     {text.toUpperCase()}{i === 0 && <span className="absolute right-[-20px] top-[8px] text-[12px]">•</span>}
//                   </div>
//                 ))}
//               </aside>
//             </main>

//             <footer id="footer" className="col-span-12 pb-[5vh] text-center text-[10vw] leading-[0.8] text-[rgba(245,245,245,0.9)] mt-auto">
//               <div>BEYOND</div>
//               <div>THINKING</div>
//               <div className="progress-indicator mx-auto mt-6 relative w-[320px] h-[1px] bg-[rgba(245,245,245,0.25)]">
//                 <div ref={progressFillRef} id="progress-fill" className="progress-fill absolute top-0 left-0 h-full bg-[rgba(245,245,245,0.95)] w-0 transition-all"></div>
//                 <div className="progress-numbers absolute top-0 left-0 right-0 flex justify-between text-[14px] -translate-y-1/2 mx-[-25px]">
//                   <span ref={currentSectionRef} id="current-section">01</span>
//                   <span id="total-sections">10</span>
//                 </div>
//               </div>
//             </footer>
//           </div>
//         </div>
//       </div>

//       <div className="end-section h-screen flex items-center justify-center bg-white">
//         <p className="fin rotate-90 sticky top-1/2 text-black text-2xl">fin</p>
//       </div>

//       <style>{`
//         .background-container { background-color: #000; }
//         .background-image { top: -10%; height: 120%; opacity: 0; transition: opacity 0.5s ease; }
//         .background-image.active { opacity: 1; z-index: 2; }
//         .background-image.previous { opacity: 1; z-index: 1; }
//         .artist.active { opacity: 1; transform: translateX(10px); padding-left: 15px; }
//         .category.active { opacity: 1; transform: translateX(-10px); padding-right: 15px; }
//         .featured-content.active { opacity: 1 !important; visibility: visible !important; }
//         .featured-content { opacity:0; visibility:hidden; }
//         .progress-fill { transition: width 0.3s cubic-bezier(0.65, 0, 0.35, 1); }
//         .header-row, .footer div { font-weight: 500; }
//         .left-column .artist, .right-column .category { text-transform: uppercase; }
//       `}</style>
//     </div>
//   );
// }




 