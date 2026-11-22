import Image from "next/image";
import Link from "next/link";
import roomImage from "@/public/room.png";

export default function SaleBanner() {
    return (
        <section className="w-full bg-neutral-02 my-8 overflow-hidden">
                <div className="flex flex-col md:flex-row items-stretch justify-between">
                    <div className="w-full md:w-1/2 relative min-h-87.5 sm:min-h-112.5 md:min-h-125">
                        <Image
                            src={roomImage}
                            alt="room image"
                            fill
                            className="object-cover"
                        />
                    </div>

                    <div className="w-full md:w-1/2 flex flex-col justify-center items-start gap-4 p-8 sm:p-12 lg:p-16">
                        <span className="text-blue-600 font-semibold text-xs tracking-wider uppercase">
                            SALE UP TO 35% OFF
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-07">
                            HUNDREDS of New lower prices!
                        </h2>
                        <p className="text-neutral-05 text-sm sm:text-base leading-relaxed">
                            It’s more affordable than ever to give every room in your home a stylish makeover.
                        </p>
                        <Link
                            href="/shop"
                            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-07 border-b border-neutral-07 pb-1 hover:opacity-70 transition-opacity mt-2"
                        >
                            Shop Now &rarr;
                        </Link>
                    </div>

                </div>
        </section>
    );
}