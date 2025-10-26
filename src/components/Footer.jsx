'use client';
import Image from 'next/image'
import React from 'react'

const Footer = () => {
  return (
    <footer
      className='w-full bg-black text-white py-[4vw] z-20'>
        <div className='w-[90%] mx-auto flex mb-[4vw]'>
          <div className='flex-1 flex flex-col gap-3'>
            <h4 className="text-3xl font-neue">Location:</h4>
            <p className="underline block font-neue">105A, Street no 4 , Vipin Garden Extension, Dwarka Mor, West Delhi, New Delhi -110059</p>
            <div className="w-[90%] h-[400px] rounded-lg overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d912.7935636841399!2d77.0323411791758!3d28.616556449263168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d053046ea2d57%3A0xbcd1f3a1871499d0!2sStreet%20Number%204%2C%20Delhi!5e0!3m2!1sen!2sin!4v1761492290653!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              >
              </iframe>
            </div>
          </div>
          <div className='flex-1 flex justify-between'>
            <div className="flex flex-col gap-3">
                <h4 className="text-3xl font-neue">Contacts:</h4>
                    {[{name:"+91 98701 29211",href:"https://www.facebook.com/share/16ysv3HAZL/"},{name:"+91 9123681013",href:"https://www.instagram.com/medixaagency48/"},{name:"shivani@medixa.agency ",href:"https://www.linkedin.com/company/medixa-agency/"}].map((item,index) => {
                        return <a key={index} href={item.href} className="underline block font-neue">{item.name}</a>
                    })}
            </div>
            <div className="flex flex-col gap-3">
                <h4 className="text-3xl font-neue">Socials:</h4>
                    {[{name:"Facebook",href:"https://www.facebook.com/share/16ysv3HAZL/"},{name:"Instagram",href:"https://www.instagram.com/medixaagency48/"},{name:"LinkedIn",href:"https://www.linkedin.com/company/medixa-agency/"}].map((item,index) => {
                        return <a key={index} href={item.href} className="underline block font-neue">{item.name}</a>
                    })}
            </div>
          </div>
        </div>
        <div className='w-full flex items-center justify-center'>
          <Image src="/images/medixa-logo.png" alt="medixa-logo-image" height={150} width={300} className='object-cover object-center'/>
        </div>
        <h2 className='text-9xl font-founders border-b-[1px] w-full text-center'>MEDIXA AGENCY</h2>
    </footer>
  )
}

export default Footer