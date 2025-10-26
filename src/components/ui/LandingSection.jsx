"use client";
import React from 'react'
import Link from "next/link";
import { BackgroundBeams } from "./background-beams";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";

const LandingSection = () => {
    return (
        <section
            data-scroll
            data-scroll-speed="2"
            // data-scroll-speed="-.3"
            className="w-[90%] mx-auto min-h-screen pt-30 bg-gray flex overflow-hidden relative z-10"
        >
            {/* Hero video */}
            <div className="h-fit relative">
                <img
                    src="/video/hero_video.gif"
                    alt="Hero video"
                    className="rounded-3xl"
                />
                <div className="w-[40%] aspect-video bg-gray rounded-tr-3xl relative -top-12"></div>
            </div>

            {/* Hero Text */}
            <div className="w-[60%] flex flex-col h-fit">
                <h1>
                    <span className="bg-gray text-black font-nohemi font-medium text-6xl py-5 px-7 rounded-l-3xl relative -left-45 w-full -top-7 text-nowrap">
                        From Digital Strategy to
                    </span>
                    <br />
                    <span className="bg-gray text-black font-nohemi font-medium text-6xl py-5 px-7 rounded-l-3xl relative -left-30 w-full top-1 text-nowrap">
                        Business Growth made
                    </span>
                    <br />
                    <span className="bg-gray text-black font-nohemi text-6xl py-5 px-7 rounded-l-3xl relative -left-15 w-full top-6 text-nowrap">
                        Effortless with Medixa
                    </span>
                </h1>

                <div className="absolute top-100 px-7 flex flex-col gap-7">
                    <p className="text-black font-neue text-lg font-thin">
                        3x More Leads & Sales. Small and large businesses trust Medixa for digital marketing that drives business growth.
                    </p>
                    <div className="flex items-center space-x-4">
                        {/* <Link
                            href="/contact"
                            className="btn-primary transition-all duration-300 rounded-full capitalize font-neue"
                        >
                            GROW NOW
                            <FontAwesomeIcon icon={faArrowUp} className="ml-2 rotate-45" />
                        </Link> */}
                    </div>
                </div>
            </div>

            <BackgroundBeams />
        </section>
    )
}

export default LandingSection