'use client';
import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image';

const Testimonials = () => {
  const data = [
    {
      image: "/images/testimonies/testimony_1.jpeg",
      alt: 'testimony_1_image',
    },
    {
      image: "/images/testimonies/testimony_2.jpeg",
      alt: 'testimony_2_image',
    },
    {
      image: "/images/testimonies/testimony_3.jpeg",
      alt: 'testimony_3_image',
    },
    {
      image: "/images/testimonies/testimony_4.jpeg",
      alt: 'testimony_4_image',
    },
    {
      image: "/images/testimonies/testimony_5.jpeg",
      alt: 'testimony_5_image',
    },
    {
      image: "/images/testimonies/testimony_6.jpeg",
      alt: 'testimony_6_image',
    },
    {
      image: "/images/testimonies/testimony_7.jpeg",
      alt: 'testimony_7_image',
    },
    {
      image: "/images/testimonies/testimony_8.jpeg",
      alt: 'testimony_8_image',
    },
  ]
  const [isMouseInside,setIsMouseInside] = useState(false);
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const bubbleX = useRef(0);
  const bubbleY = useRef(0);
  const bubbleRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.current = e.clientX - rect.left - 40; // Center bubble
    mouseY.current = e.clientY - rect.top - 40;
  };

  useEffect(() => {
    const animate = () => {
      // Smoothly interpolate toward cursor
      bubbleX.current += (mouseX.current - bubbleX.current) * 0.1;
      bubbleY.current += (mouseY.current - bubbleY.current) * 0.1;

      if (bubbleRef.current) {
        bubbleRef.current.style.transform = `translate3d(${bubbleX.current}px, ${bubbleY.current}px, 0)`;
      }
      requestAnimationFrame(animate);
    };
    animate();
  }, []);

  return (
    <section
        data-scroll
        data-scroll-speed="4"
        className='w-full h-fit bg-charcoal rounded-t-[25px] pt-25 relative z-20 -top-130'
        onMouseEnter={() => setIsMouseInside(true)}
        onMouseLeave={() => setIsMouseInside(false)}
        onMouseMove={handleMouseMove}
    >
        <div
          ref={bubbleRef}
          className={`pointer-events-none absolute w-20 aspect-square rounded-full bg-coral text-white font-thin font-neue text-md flex items-center justify-center transition-opacity duration-300
          ${isMouseInside ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}
          style={{ left: 0, top: 0 }}
        >
          SWIPE
        </div>
        <div className='w-[90%] mx-auto pb-7'>
            <h3
                className='py-3 border-b-[1px] border-gray text-gray text-[3.5vw] font-neue'
            >
                What we are proud of:
            </h3>
            <div className='my-10'>
              <h4 className='text-2xl font-neue font-medium text-gray my-3'>Our clients say it all</h4>
              <div className='flex flex-row gap-5 overflow-hidden overflow-x-auto scrollbar-hide'>
                {
                  data.map((data, index) => 
                    <Image key={index} src={data?.image} alt={data?.alt} width={200} height={300}/>
                    )
                }
              </div>
            </div>
        </div>
    </section>
  )
}

export default Testimonials