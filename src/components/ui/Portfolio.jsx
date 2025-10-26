'use client';

import React from 'react'
import { motion } from "framer-motion";
import {useState} from "react";
import Image from 'next/image';

const PortfolioCard = (props) => {
  const [isHover, setHover] = useState(false);
  const {index,image,name,alt,showname} = props;
  const left = index&1;
  return (
    <div
        className={`w-full h-full relative rounded-lg`}
        onMouseEnter={() => setHover(true)} 
        onMouseLeave={() => setHover(false)} 
    >
        {showname && <h1 className={`flex uppercase absolute text-coral z-20 text-[10vw] font-founders top-[50%] -translate-y-[60%] overflow-hidden ${left ? "left-full -translate-x-[50%]" : "right-full translate-x-[50%]"} `}>
            {String(name).split("").map((item,index) => {
                return <motion.span
                            className="block" 
                            initial={{y:"100%"}} 
                            animate={isHover ? {y:"0%"} : {y:"100%"}}  
                            transition={{ease:[0.65, 0, 0.35, 1] ,delay:index*.05}} 
                            key={index}
                        >
                            {item === " " ? "\u00A0" : item}
                        </motion.span>
            })}
        </h1> } 
        <Image
            className="object-cover rounded-lg hover:scale-95 w-full h-full" 
            src={image}
            width={100}
            height={100}
            alt={alt}
        />   
    </div>
  )
}


const Portfolio = () => {

    const projects = [
        {
            title:'Social Media Management Assets',
            data:[
                {
                    name: "Hello picnic",
                    image: "/images/projects/hello_picnic.jpeg",
                    alt: 'hello_picnic_image',
                },
                {
                    name: "Life coach",
                    image: "/images/projects/life_coach.jpeg",
                    alt: 'life_coach_image',
                },
                {
                    name: "Interior design brand",
                    image: "/images/projects/interior_design_brand.jpeg",
                    alt: 'interior_design_brand_image',
                },
                {
                    name: "Skin care brand",
                    image: "/images/projects/skin_care_brand.jpeg",
                    alt: 'skin_care_brand_image',
                }
            ]
        },
        {
            title:'Meta & Google Ads Campaigns',
            data:[
                {
                    name: "Hello picnic",
                    image: "/images/projects/meta_ad_1.jpeg",
                    alt: 'hello_picnic_image',
                },
                {
                    name: "Life coach",
                    image: "/images/projects/meta_ad_2.jpeg",
                    alt: 'life_coach_image',
                },
                {
                    name: "Interior design brand",
                    image: "/images/projects/meta_ad_3.jpeg",
                    alt: 'interior_design_brand_image',
                },
                {
                    name: "Skin care brand",
                    image: "/images/projects/meta_ad_4.jpeg",
                    alt: 'skin_care_brand_image',
                },
                {
                    name: "Skin care brand",
                    image: "/images/projects/meta_ad_5.jpeg",
                    alt: 'skin_care_brand_image',
                },
                {
                    name: "Skin care brand",
                    image: "/images/projects/meta_ad_6.jpeg",
                    alt: 'skin_care_brand_image',
                }
            ]
        }
    ]

  return (
    <section
        data-scroll
        data-scroll-speed="2"
        className='w-full h-fit bg-dark-green rounded-t-[25px] pt-25 relative z-10 -top-50'>
        <div className='w-[90%] mx-auto pb-7'>
            <h3
                className='py-3 border-b-[1px] border-gray text-[#CDEA68] text-[3.5vw] font-neue'
            >
                Our Featured Projects:
            </h3>
            {
                projects?.map((project,key) => 
                    <div key={key} className='my-10'>
                        <h4 className='text-2xl font-neue font-medium text-[#CDEA68] my-3'>{project.title}</h4>
                        <div className={`grid gap-5 ${key == 1 ? 'grid-cols-3' : 'grid-cols-2'}`}>
                            {
                                project?.data.map((data,index) => <PortfolioCard key={index} index={index+1} image={data?.image} name={data?.name} alt={data?.alt} showname={!key}/>)
                            }
                        </div>
                    </div>)
            }
        </div>
    </section>
  )
}

export default Portfolio