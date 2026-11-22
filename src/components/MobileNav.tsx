"use client"
import { useEffect, useState } from 'react';
import Image from 'next/image';
import NavLink from './NavLink';
import closeIcon from "@/public/assets/icons/close.svg"
import searchIcon from "@/public/assets/icons/search.svg"
import shopingbagIcon from "@/public/assets/icons/shoppingbag.svg"
import facebook from "@/public/assets/icons/facebook.svg"
import instagram from "@/public/assets/icons/instagram.svg"
import youtube from "@/public/assets/icons/youtube.svg"
import burgerMenu from "@/public/assets/icons/burgermenu.svg"

export default function MobileNav() {
    const [isClose, setClose] = useState<boolean>(true);

    function handleClose() {
        setClose((close) => !close)
    }
    useEffect(() => {
        if (!isClose) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        // Cleanup function لو الكومبوننت حصلّه unmount
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isClose]);
    return (
        <>
            <header className=" sm:hidden flex justify-between items-center px-6 py-4 border-b border-neutral-02 bg-white sticky top-0 z-40">
                <div className="flex items-center gap-4">
                    <button onClick={handleClose} aria-label="Open Menu" className="p-1">
                        <Image src={burgerMenu} alt="open Navbar" width={20} height={20} />
                    </button>
                    <h1 className="font-bold text-[18px] tracking-tight">3legant<span className="text-neutral-04">.</span></h1>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative cursor-pointer">
                        <Image src={shopingbagIcon} alt="open cart" width={22} height={22} />
                        <span className="absolute -top-1 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
                            0
                        </span>
                    </div>
                </div>
            </header>
            <div
                className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 sm:hidden ${isClose ? "opacity-0 pointer-events-none" : "opacity-100"
                    }`}
                onClick={handleClose}
            />

            <section
                className={`fixed inset-y-0 left-0 bg-white sm:hidden flex flex-col h-screen p-4 gap-5 z-50 w-[90%] max-w-sm shadow-xl transition-transform duration-300 ease-in-out ${isClose ? "-translate-x-full" : "translate-x-0"
                    }`}
            >
                <section className="w-full">
                    <div className="flex justify-between items-center w-full py-4">
                        <p className="font-medium text-[20px]">3legant</p>
                        <button onClick={() => handleClose()} aria-label="Close Menu">
                            <Image src={closeIcon} alt="close Navbar" />
                        </button>
                    </div>
                </section>

                <section className="relative w-full">
                    <input
                        type="text"
                        className="w-full border border-neutral-07 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none"
                        placeholder="Search"
                    />
                    <Image src={searchIcon} alt="Search" className="w-5 h-5 absolute left-3 top-2.5 opacity-50" />
                </section>

                <section className="flex-1 overflow-y-auto">
                    <nav className="w-full mt-4">
                        <ul className="flex flex-col w-full">
                            {[
                                { href: '/', label: 'Home' },
                                { href: '/shop', label: 'Shop' },
                                { href: '/about', label: 'about' },
                                { href: '/contact', label: 'Contact Us' },
                            ].map((item) => (
                                <li
                                    key={item.href}
                                    className="py-4 px-6 text-left relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-neutral-03"
                                    onClick={() => handleClose()}
                                >
                                    <NavLink href={item.href}>{item.label}</NavLink>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </section>

                <section className="flex items-center gap-2">
                    <p>cart</p>
                    <Image src={shopingbagIcon} alt="shopping cart" width={20} />
                </section>

                <section>
                    <button className="w-full py-2 bg-black text-white rounded-lg">sign in</button>
                </section>

                <div className="flex justify-center items-center gap-4 py-2">
                    <Image src={instagram} alt="instagram icon" width={24} />
                    <Image src={facebook} alt="facebook icon" width={24} />
                    <Image src={youtube} alt="youtube icon" width={24} />
                </div>
            </section>
        </>
    )
}