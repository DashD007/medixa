"use client";
import Image from 'next/image';
import React from 'react';
import { motion } from 'framer-motion';

const ServiceCard = ({ data, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.15, // Stagger effect: each card delays by 0.15s
        ease: [0.25, 0.46, 0.45, 0.94] // Custom easing for smooth animation
      }}
      viewport={{ 
        once: true, // Animation happens only once
        margin: "-100px" // Trigger animation 100px before card enters viewport
      }}
      whileHover={{ 
        y: -10, 
        transition: { duration: 0.3 } 
      }}
      className='border-[1px] border-[#d3d3d3] rounded-md p-4 flex flex-col gap-3 bg-white'
    >
      <div className='rounded-md overflow-hidden'>
        <Image 
          src={data.imageURL} 
          alt={data.alt} 
          width={200} 
          height={140} 
          className='object-center object-cover w-full aspect-video'
        />
      </div>
      <h3 className='text-2xl font-medium font-neue text-black'>{data.title}</h3>
      <p className='text-md font-thin font-neue text-black'>{data.content}</p>
    </motion.div>
  )
}

const Services = () => {
  const servicesData = [
    {
      imageURL: '/images/services/Google_Meta_ad.png',
      alt: 'google_meta_ad_illustration',
      title: 'Google and Meta Ads',
      content: 'Maximize ROI with expert-led Meta and Google ads that reach your ideal audience and boost engagement.'
    },
    {
      imageURL: '/images/services/Social_Media_Management.png',
      alt: 'social_media_management_illustration',
      title: 'Social Media Management',
      content: 'Maximize ROI with expert-led Meta and Google ads that reach your ideal audience and boost engagement.'
    },
    {
      imageURL: '/images/services/Lead_Generation.png',
      alt: 'lead_generation_illustration',
      title: 'Lead Generation',
      content: 'Fuel your sales with high-quality leads through tailored, conversion-focused strategies.'
    },
    {
      imageURL: '/images/services/Website_Development.png',
      alt: 'website_development_illustration',
      title: 'Website Development',
      content: 'Build a strong digital presence with custom, responsive websites tailored to your brand and goals.'
    }
  ];

  return (
    <section className='bg-gray w-screen -mt-70 pt-25 min-h-screen'>
      <div className='w-[90%] mx-auto'>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className='text-[3.5vw] font-neue text-black mb-5'
        >
          What We Provide:
        </motion.h2>
        <div className='grid grid-cols-4 grid-rows-1 gap-3'>
          {
            servicesData?.map((data, key) => (
              <ServiceCard data={data} key={key} index={key} />
            ))
          }
        </div>
      </div>
    </section>
  )
}

export default Services