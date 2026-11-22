import Image from "next/image";
import Link from "next/link";
import facebook from "@/public/assets/icons/facebook.svg";
import instagram from "@/public/assets/icons/instagram.svg";
import youtube from "@/public/assets/icons/youtube.svg";

export default function Footer() {
    return (
        <footer className="bg-neutral-06 text-white pt-16 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <section className="flex flex-col sm:flex-row justify-between items-center gap-8 pb-12">
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4 text-center sm:text-left">
                        <h1 className="font-bold text-[20px] tracking-tight">
                            3legant<span className="text-neutral-04">.</span>
                        </h1>
                        <span className="hidden sm:block text-neutral-04 text-[20px]"> | </span>
                        <p className="text-neutral-03 text-sm">Gift & Decoration Store</p>
                    </div>
                    <nav>
                        <ul className="flex flex-col sm:flex-row justify-center items-center gap-8 text-sm font-medium">
                            <li>
                                <Link href="/" className="hover:text-neutral-03 transition-colors">Home</Link>
                            </li>
                            <li>
                                <Link href="/shop" className="hover:text-neutral-03 transition-colors">Shop</Link>
                            </li>
                            <li>
                                <Link href="/about" className="hover:text-neutral-03 transition-colors">About</Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-neutral-03 transition-colors">Contact Us</Link>
                            </li>
                        </ul>
                    </nav>
                </section>
                <section className="flex flex-col-reverse sm:flex-row justify-between items-center gap-6 pt-8 border-t border-neutral-05">
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-6 text-xs text-neutral-03">
                        <p>Copyright © 2026 3legant. All rights reserved</p>
                        <div className="flex gap-6">
                            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                            <Link href="/terms" className="hover:text-white transition-colors">Terms of Use</Link>
                        </div>
                    </div>
                    <div className="flex justify-center items-center gap-6">
                        <Image
                            src={instagram}
                            alt="instagram icon"
                            width={20}
                            height={20}
                            className="opacity-80 hover:opacity-100 cursor-pointer transition-opacity"
                        />
                        <Image
                            src={facebook}
                            alt="facebook icon"
                            width={20}
                            height={20}
                            className="opacity-80 hover:opacity-100 cursor-pointer transition-opacity"
                        />
                        <Image
                            src={youtube}
                            alt="youtube icon"
                            width={20}
                            height={20}
                            className="opacity-80 hover:opacity-100 cursor-pointer transition-opacity"
                        />
                    </div>

                </section>
            </div>
        </footer>
    );
}