import Image from "next/image";
import Link from "next/link";
import shopImage from "../../../../public/shopImage.png";

export default function Herobanner() {
    return (
        <section className="relative overflow-hidden py-20 sm:py-28 px-6 text-center flex flex-col items-center justify-center mb-12">
            <Image
                src={shopImage}
                alt="Shop banner"
                fill
                priority
                className="object-cover object-center -z-10"
            />
            <div className="absolute inset-0 bg-white/30 -z-10" />

            <nav
                aria-label="Breadcrumb"
                className="relative z-10 flex items-center justify-center gap-3 text-sm mb-3"
            >
                <Link
                    href="/"
                    className="text-neutral-04 hover:text-neutral-07 transition-colors"
                >
                    Home
                </Link>
                <span className="text-neutral-04">&gt;</span>
                <span className="text-neutral-07 font-medium">Shop</span>
            </nav>

            <h1 className="relative z-10 text-4xl sm:text-[54px] font-medium tracking-tight text-neutral-07 leading-tight mb-3">
                Shop Page
            </h1>

            <p className="relative z-10 text-sm sm:text-lg text-neutral-07 max-w-md">
                Let’s design the place you always imagined.
            </p>
        </section>)
}
