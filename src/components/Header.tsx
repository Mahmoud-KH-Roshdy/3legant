import Image from "next/image";
import searchIcon from "@/public/assets/icons/search.svg"
import shopingbagIcon from "@/public/assets/icons/shoppingbag.svg"
import userAccount from "@/public/assets/icons/usercircle.svg"
import NavLink from "./NavLink";
import MobileNav from "./MobileNav";
export default function Header() {
    return (
        <>
            <MobileNav />
            <header className="w-full bg-white border-b border-neutral-02 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="hidden sm:flex justify-between items-center py-6">
                        <section>
                            <h1 className="font-medium text-[20px]">
                                <span className="font-bold text-[18px] tracking-tight">3legant<span className="text-neutral-04">.</span></span>
                            </h1>
                        </section>
                        <section>
                            <nav>
                                <ul className="flex justify-center items-center gap-9">
                                    <li className="text-neutral-07">
                                        <NavLink href="/">Home</NavLink>
                                    </li>
                                    <li className="text-neutral-04">
                                        <NavLink href="/shop">Shop</NavLink>
                                    </li>
                                    <li className="text-neutral-04">
                                        <NavLink href="/about">About</NavLink>
                                    </li>
                                    <li className="text-neutral-04">
                                        <NavLink href="/contact">Contact Us</NavLink>
                                    </li>
                                </ul>
                            </nav>
                        </section>
                        <section className="flex justify-center items-center gap-4 cursor-pointer">
                            <Image src={searchIcon} alt="Search icon" className="w-6 h-6" />
                            <Image src={userAccount} alt="user account icon" className="w-6 h-6" />
                            <Image src={shopingbagIcon} alt="shopingbag icon" className="w-6 h-6" />
                        </section>
                    </div>
                </div>
            </header>
        </>
    )
}
