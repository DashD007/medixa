'use client';

import {useState,useEffect} from 'react';
import Link from "next/link";
import Image from 'next/image';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import useLocomotiveScroll from '@/hooks/useLocomotiveScroll';

const Header = () => {
    const scroll = useLocomotiveScroll(); // ✅ Get instance
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        if (!scroll) return;
        // ✅ Listen to locomotive scroll instead of window.scroll
        scroll.on("scroll", (obj) => {
            const scrollY = obj.scroll.y || 0;
            setIsScrolled(scrollY > 50);
        });

        return () => scroll.off("scroll");
    }, [scroll]);

    const navLinks = [
        { href: '/', label: 'Home' },
        { href: '/services', label: 'Services' },
        { href: '/about', label: 'About' },
    ]

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-900 ease-in-out bg-transparent flex justify-center ${isScrolled ? 'pt-5' : ''}`}>
        <nav className={`transition-all duration-900 ease-in-out ${
          isScrolled
            ? 'bg-charcoal backdrop-blur-lg shadow-2xl rounded-full p-3 w-[90%]'
            : 'bg-gray px-4 sm:px-6 lg:px-8 py-4 w-full'
        }`}>
            <div className="flex items-center justify-between">
                {/* LOGO */}
                <Link href='/'
                    className={`transition-all duration-300 ${isScrolled ? 'scale-90' : 'scale-100'}`}>
                    <Image 
                        src={isScrolled ? '/images/logo.png' : '/images/medixa-logo.png'} 
                        alt="medixa-logo"
                        width={isScrolled ? 60 : 200}
                        height={isScrolled ? 60 : 100}
                        className={`object-center object-cover`} 
                        priority={true} 
                    />
                </Link>

                {/* navigations */}
                <div className="flex items-center space-x-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`px-4 py-2 rounded-full font-medium font-neue-montreal transition-all duration-300 hover:bg-purple/10 hover:text-purple ${
                            isScrolled ? 'text-gray' : ''
                            }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
                    
                {/* cta button */}
                <div className="flex items-center space-x-4">
                    <Link
                        href="/contact"
                        className={`btn-primary transition-all duration-300 rounded-full capitalize font-neue-montreal `}
                    >
                    INQUIRY NOW
                    <FontAwesomeIcon icon={faArrowUp} className="ml-2 rotate-45" />
                    </Link>
                </div>
            </div>
        </nav>
    </header>
  )
}

export default Header