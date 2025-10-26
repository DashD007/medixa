
const AboutUs = () => {
  return (
    <section 
        data-scroll
        data-scroll-speed="3" 
        className='w-full h-fit bg-light-green rounded-t-[25px] pt-[6vw] relative z-30 -top-50'
        >
        <div className="w-[90%] mx-auto">
            <h2 className='text-[3.5vw] font-neue text-white'>
                Medixa is a strategic digital marketing agency that helps brands go beyond followers — we turn clicks into customers with results-driven advertising.
            </h2>
            <div className="border-t-[1px] border-white mt-10 pb-[6vw] flex gap-10 py-7 text-white">
                <div className="w-[70%]">
                    <h3 className="font-neue text-3xl mb-4">What you can expect:</h3>
                    <div className="flex flex-col gap-4">
                        <p className="font-neue text-lg">
                            Partnering with Medixa isn’t just about digital marketing — it’s about unlocking your brand’s full growth potential. Here’s what we do:
                        </p>
                        <p className="font-neue text-lg">We create a tailored digital marketing strategy for your business and implement it to drive measurable results. From increasing leads and boosting sales to enhancing your online visibility, we help your brand grow and reach its full potential across digital platforms.</p>
                    </div>
                </div>
                <div className="flex flex-col gap-3">
                    <h4 className="text-3xl font-neue">Socials:</h4>
                        {[{name:"Facebook",href:"https://www.facebook.com/share/16ysv3HAZL/"},{name:"Instagram",href:"https://www.instagram.com/medixaagency48/"},{name:"LinkedIn",href:"https://www.linkedin.com/company/medixa-agency/"}].map((item,index) => {
                            return <a key={index} href={item.href} className="underline block font-neue pl-3">{item.name}</a>
                        })}
                </div>
            </div>
        </div>
    </section>
  )
}

export default AboutUs