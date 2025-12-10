
"use client" 

import Link from "next/link";
import { useState } from "react";




interface NavItem {
    name: string;
    href: string;
}

interface NavbarProps {
    links: NavItem[]; 
    churchName?: string; 
}


// Simple SVG for the Menu Icon
const MenuIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
);

// Simple SVG for the Close Icon (X)
const CloseIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);


// --- COMPONENT WITH TYPED PROPS ---

export default function Navbar({ links, churchName = "GrantFamily Church" }: NavbarProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-40 shadow-lg bg-white border-b border-gray-100">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    
                    {/* 1. Logo/Church Name */}
                    <div className="shrink-0">
                        <Link href="/" className="text-2xl font-bold text-blue-700 hover:text-blue-900 transition-colors">
                            {churchName}
                        </Link>
                    </div>

                    {/* 2. Desktop Navigation Links */}
                    <ul className="hidden md:flex items-center space-x-6">
                        {links.map((item) => ( // Use the 'links' prop here
                            <li key={item.name}>
                                <Link 
                                    href={item.href} 
                                    className="text-gray-700 hover:text-blue-600 font-semibold transition-colors text-lg"
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* 3. Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-gray-700 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-md p-1 transition-colors"
                            aria-expanded={isMenuOpen}
                            aria-controls="mobile-menu"
                        >
                            {isMenuOpen ? (
                                <CloseIcon className="w-6 h-6" />
                            ) : (
                                <MenuIcon className="w-6 h-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* 4. Mobile Menu Panel */}
            <div 
                id="mobile-menu" 
                className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
                    isMenuOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
                }`}
            >
                <ul className="flex flex-col space-y-2 p-4 bg-gray-50 border-t border-gray-200">
                    {links.map((item) => ( // Use the 'links' prop here too
                        <li key={item.name}>
                            <Link 
                                href={item.href} 
                                onClick={() => setIsMenuOpen(false)} 
                                className="block w-full py-2 px-3 text-lg font-medium text-gray-700 rounded-md hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                            >
                                {item.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}