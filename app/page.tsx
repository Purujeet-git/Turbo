"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { Black_Ops_One } from 'next/font/google';
import Marquee from 'react-fast-marquee';

const black = Black_Ops_One({
  subsets: ['latin'],
  weight: ['400']
});
gsap.registerPlugin(ScrollTrigger);

export default function TurboFixedInline() {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const imgRef = useRef(null);
  const div1Ref = useRef(null);
  const div2Ref = useRef(null);
  const img2Ref = useRef(null);
  const img3Ref = useRef(null);
  const div4Ref = useRef(null);
  const fixedDiv = useRef(null);
  const pimg1 = useRef(null);
  const pimgend = useRef(null);

  useEffect(() => {
    // 1. Initial State Setup
    // We use GSAP to set the initial position to avoid CSS/GSAP transform conflicts.
    gsap.set(textRef.current, {
      position: "fixed",
      top: "82%",       // Center vertically
      left: "50%",      // Center horizontally
      xPercent: -50,    // Perfectly align center (replaces -translate-x-1/2)
      yPercent: -50,    // Perfectly align center (replaces -translate-y-1/2)
      scale: 1,
    });

    let ctx = gsap.context(() => {
      // 2. The Scroll Animation
      gsap.to(textRef.current, {
        scrollTrigger: {
          trigger: heroRef.current, // Use the hero section as the measurement
          start: "top top",         // Start animating immediately
          end: "bottom top",        // Finish animating right as the hero section leaves the screen
          scrub: 1,
        },
        top: "48px",        // 48px is the exact vertical center of our h-24 (96px) header!
        scale: 0.1,         // Shrink it down (Adjust this number to make the final logo bigger/smaller)
        ease: "power2.inOut",
      });

      gsap.to(imgRef.current, {
        scrollTrigger: {
          // It's often safer to use the parent container as the trigger when 
          // scaling an element, so the trigger's height doesn't change during the animation.
          trigger: imgRef.current,
          start: "top top",          // START when the TOP of the image hits the TOP of the screen
          end: "bottom top",         // END when the BOTTOM of the image hits the TOP of the screen
          scrub: 1,
        },
        scale: 0.01,
        opacity: 0,
        transformOrigin: "top center", // Shrinks upwards seamlessly as you scroll down
        ease: "none"                   // "none" is usually best for scroll scrubbing so it feels perfectly tied to the mouse wheel
      });

      gsap.to(img2Ref.current, {
        scrollTrigger: {
          trigger: img2Ref.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
        scale: 0.01,
        opacity: 0,
        transformOrigin: "top center",
        ease: "circ.out"
      })
      

      gsap.to(img3Ref.current, {
        scrollTrigger: {
          trigger: div4Ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
        translateY: "100",
        transformOrigin: "top center",
        ease: "sine.inOut",
      })
    });

    const media = gsap.matchMedia();
    media.add("(min-width: 768px)", () => {
      ScrollTrigger.create({
        trigger: pimg1.current,
        start: "top top",
        endTrigger: pimgend.current,
        end: "bottom bottom",
        pin: fixedDiv.current,
        pinSpacing: false,
      });
    });

    return () => {
      ctx.revert();
      media.revert();
    };
  }, []);

  return (
    <div className="relative w-full font-sans bg-black">

      {/* 1. FIXED HEADER (INFO & CART) 
          h-24 is 96px tall. Center is 48px.
      */}
      <header className="fixed top-0 left-0 w-full h-16 md:h-24 flex justify-between items-center px-5 md:px-10 z-50 pointer-events-none mix-blend-difference text-white">
        <div className="pointer-events-auto text-lg md:text-2xl font-bold tracking-widest cursor-pointer">INFO</div>
        <div className="pointer-events-auto text-lg md:text-2xl font-bold tracking-widest cursor-pointer">CART</div>
      </header>

      {/* 2. THE PERMANENT FIXED "TURBO" TEXT
          It starts massive in the center, then GSAP shrinks it and moves it up to top: 48px
      */}
      <h1
        ref={textRef}
        className="z-50 mix-blend-difference text-white text-[28vw] md:text-[60vh] font-black pointer-events-none leading-none tracking-normal md:tracking-tighter"
      >
        TURBO
      </h1>

      {/* 3. HERO SECTION (Serves as the scroll trigger distance) */}
      <section ref={heroRef} className="h-screen w-full relative z-10 flex items-center justify-center">
        {/* Mock background image */}
        <div className="absolute inset-0 opacity-40 bg-cover bg-center pointer-events-none -z-10" />
      </section>

      {/* 4. LIGHT CONTENT SECTION (Demonstrates the color inversion) */}
      {/* 4. LIGHT CONTENT SECTION */}
      <section className="min-h-[120svh] md:h-[150vh] w-full bg-[#f4f4f4] flex flex-col items-center justify-center z-20 relative overflow-hidden px-4 md:px-0">

        {/* WRAPPER DIV: GSAP targets this div, not the Next.js image directly */}
        <div
          ref={imgRef}
          className="h-full w-full will-change-transform origin-center"
        >
          <Image
            className='rounded-xl shadow-2xl h-full w-full object-cover'
            src={'/img1.webp'}
            alt='background'
            height={700}
            width={700}
            priority // Good practice for above-the-fold images
          />

        </div>
        <p className='absolute bottom-36 md:bottom-50 text-center text-black text-4xl sm:text-6xl md:text-8xl font-semibold -z-10 leading-none'>TUR*BO GROCERY & DELI</p>
        <p className='absolute bottom-20 md:bottom-30 text-center text-black text-4xl sm:text-6xl md:text-8xl font-bold z-10 leading-none'>FINE BONDEGA PRODUCTS</p>
        <p className='absolute bottom-8 md:bottom-10 text-center text-black text-4xl sm:text-6xl md:text-8xl font-extrabold -z-10 leading-none'>9 TURBO DR.</p>
      </section>

      {/* 5. DARK CONTENT SECTION */}
      <section ref={div1Ref} className="min-h-[120svh] md:h-[150vh] w-full bg-zinc-900 flex flex-col items-center justify-center p-5 md:p-10 z-20 relative overflow-hidden">

        <div className='h-[80svh] md:h-screen w-full flex items-center justify-center'>
          <Image ref={img2Ref}
            className='w-auto h-full object-contain'
            src={"/img2.webp"}
            alt='image two'
            height={800}
            width={500}
          />
        </div>
        <p style={{ WebkitTextStroke: '2px white' }} className={`${black.className} text-transparent text-5xl sm:text-7xl md:text-8xl w-full md:w-1/2 text-center md:text-left leading-none`}>
          NEW BODEGA GRAND OPENING
        </p>
      </section>
      <section ref={div2Ref} className="h-[80svh] md:h-screen w-full bg-zinc-900 flex flex-col items-center justify-center p-5 md:p-10 z-20 relative overflow-hidden">

        <div className='h-full w-full flex relative items-center justify-center'>
          <Image ref={img3Ref}
            className='w-auto h-72 sm:h-96 md:h-98 object-contain'
            src={"/img3.webp"}
            alt='image two'
            height={800}
            width={500}
          />
          <Image ref={img3Ref}
            className='w-auto h-72 sm:h-96 md:h-98 absolute top-8 md:top-10 object-contain'
            src={"/img3.webp"}
            alt='image two'
            height={800}
            width={500}
          />
        </div>
        <p ref={div4Ref} className={`${black.className} text-8xl w-1/2`}>

        </p>
      </section>

      <section className="w-full bg-white flex flex-col md:flex-row items-start z-20 relative">
        <div className='flex flex-col items-center w-full md:w-1/2'>
          <Image
          ref={pimg1}
          className='h-[85svh] md:h-screen w-auto object-contain'
            src={'/img4.webp'}
            alt='tshirt'
            height={700}
            width={400}
          />
          <Image
          className='h-[85svh] md:h-screen w-auto object-contain'
            src={'/img54.webp'}
            alt='tshirt'
            height={700}
            width={400}
          />
          <Image
          className='h-[85svh] md:h-screen w-auto object-contain'
            src={'/img6.webp'}
            alt='tshirt'
            height={700}
            width={400}
          />
          <Image
          className='h-[85svh] md:h-screen w-auto object-contain'
            src={'/img7.webp'}
            alt='tshirt'
            height={700}
            width={400}
          />
          <Image
          className='h-[85svh] md:h-screen w-auto object-contain'
            src={'/img8.webp'}
            alt='tshirt'
            height={700}
            width={400}
          />
          <Image
          className='h-[85svh] md:h-screen w-auto object-contain'
            src={'/img9.webp'}
            alt='tshirt'
            height={700}
            width={400}
          />
          <Image
          className='h-[85svh] md:h-screen w-auto object-contain'
            src={'/img10.webp'}
            alt='tshirt'
            height={700}
            width={400}
          />
          <Image
          className='h-[85svh] md:h-screen w-auto object-contain'
            src={'/img11.webp'}
            alt='tshirt'
            height={700}
            width={400}
          />
          <Image
          ref={pimgend}
          className='h-[85svh] md:h-screen w-auto object-contain'
            src={'/img54.webp'}
            alt='tshirt'
            height={700}
            width={400}
          />
        </div>
        <div ref={fixedDiv} className='w-full md:w-1/2 min-h-screen md:h-screen bg-white px-5 py-10 md:p-0'>
          <p className='md:pt-20 md:pl-20 font-semibold text-2xl md:text-3xl text-black'>UNIFORM TEE REVERSIBLE</p>
          <p className='md:pl-20 font-semibold text-2xl md:text-3xl text-black'>$120.00 USD</p>
          <p className='pt-8 md:pt-10 md:pl-20 font-semibold text-lg md:text-xl text-black'>SIZE</p>
          <div className='md:pl-20 flex flex-wrap items-center gap-3 md:gap-4 font-bold'>
            <button className='text-black border-black border-2 px-5 py-3'>XS</button>
            <button className='text-black border-black border-2 px-5 py-3'>S</button>
            <button className='text-black border-black border-2 px-5 py-3'>M</button>
            <button className='text-black border-black border-2 px-5 py-3'>L</button>
            <button className='text-black border-black border-2 px-5 py-3'>XL</button>
          </div>
          <button className='bg-black w-full md:ml-20 md:w-1/2 p-4 md:p-5 my-5 md:m-4 font-bold text-2xl md:text-3xl'>ADD TO CART</button>
          <p className='text-black md:pl-20 font-bold font-mono'>SHIPS ON JUN 18,2025</p>
          <h2 className='pt-6 md:pt-0 md:pl-20 font-bold text-2xl md:text-3xl text-black'>DESCRIPTION</h2>
          <p className='md:pl-20 text-black font-semibold text-base md:text-xl leading-snug'>FOR LONG WALKS TO THE BODEGA, EVENINGS WITH THE HOMIES, OR DESTABILIZING LOCAL TRENDS. THE UNIFORM TEE FEATURES REVERSIBLE GRAPHICS WITH OUR TUR*BO LOGO AND UNIQUE MOTIFS. CUT IN OUR 280GSM HEAVYWEIGHT 100% ORGANIC COTTON, WITH A BOXY OVERSIZED FIT IN THE SHOULDERS AND CROPPED NEAR THE WAIST. IT'S THE GRAND OPENING, YA'LL!</p>
          <p className='pt-5 md:pl-20 md:p-5 text-black font-semibold text-base md:text-xl leading-snug'>MADE IN THE USA. GOTS-CERTIFIED-NO PESTICIDES, ENVIRONMENTALLY FRIENDLY, FAIR LABOR.</p>
        </div>
      </section>
      {/* --- IMAGE SECTION --- */}
      {/* 1. Change 'h-screen' to a defined height, e.g., 'h-[100vh]' or similar.
        2. Add 'sticky top-0'. This makes the image freeze on the screen 
           once it hits the top.
        3. Give it a lower z-index (z-0 or z-10).
      */}
      <section className='w-full h-screen sticky top-0 z-0'>
        <Image
          className='h-full w-full object-cover' // Added object-cover to prevent stretching
          src={'/img12.webp'}
          alt='image'
          height={700}
          width={1200}
        />
      </section>

      {/* --- FOOTER SECTION --- */}
      {/* 1. Keep 'relative'.
        2. MUST add a solid background color (e.g., 'bg-black'). 
           If it's transparent, you'll just see the image through it!
        3. Add a higher z-index (z-20) so it physically slides OVER the sticky image.
      */}
      <footer className='relative min-h-screen bg-black z-20 overflow-hidden text-white flex flex-col justify-between'>
        
        {/* Your giant TURBO text */}
        <h1 style={{ WebkitTextStroke: '2px white' }} className='text-center text-[29vw] md:text-[55vh] font-mono font-black text-transparent pt-20 md:pt-10 leading-none tracking-normal'>
          TURBO 
        </h1>
        
        {/* The floating buttons */}
        {/* (I adjusted the positioning slightly to use flex/absolute better, but your original left/top works too) */}
        <div className="absolute inset-x-0 top-1/3 flex flex-wrap items-center justify-center gap-4 md:gap-10 px-4 pointer-events-none z-10">
          <button className='pointer-events-auto bg-orange-500 hover:bg-orange-400 transition-colors rounded-xl px-5 md:px-8 py-3 md:py-4 font-bold text-black text-xl sm:text-3xl md:text-5xl md:mt-32'>
            INSTAGRAM
          </button>
          <button className='pointer-events-auto bg-orange-500 hover:bg-orange-400 transition-colors rounded-xl px-5 md:px-8 py-3 md:py-4 font-bold text-black text-xl sm:text-3xl md:text-5xl md:-mt-20'>
            TERMS
          </button>
          <button className='pointer-events-auto bg-orange-500 hover:bg-orange-400 transition-colors rounded-full h-20 w-20 md:h-32 md:w-32 flex items-center justify-center font-bold text-black text-xl sm:text-3xl md:text-5xl md:mt-40'>
            FAQ
          </button>
        </div>

        {/* The Marquee at the very bottom */}
        <div className="w-full pb-6">
          <Marquee speed={60} gradient={false} className='text-3xl md:text-5xl font-bold py-4 border-y-2 border-white'>
            <span className="mx-4">MADE IN USA * </span>
            <span className="mx-4">SUSTAINABLE MATERIALS * </span>
            <span className="mx-4">BLACK-OWNED * </span>
            <span className="mx-4">ETHICALLY SOURCED * </span>
            <span className="mx-4">RECYCLED PACKAGING * </span>
            <span className="mx-4">DESIGNED IN BROOKLYN * </span>
          </Marquee>
          <div className="text-center mt-2 text-sm text-gray-400">&copy; {new Date().getFullYear()} Turbo Grocery</div>
        </div>
        
      </footer>

    </div>
  );
}
