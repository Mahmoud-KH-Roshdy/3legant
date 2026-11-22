import Image from "next/image";
import landingImage from "@/public/landing.png";

export default function HeroSection() {
    return (
        <>
            <section className="flex justify-center py-12">
                <Image src={landingImage} alt="landing" className="w-full h-auto object-cover rounded-xl" priority />
            </section>
            <section className="py-4">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16">
                    <div className="w-full md:w-1/2">
                        <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-bold leading-tight tracking-tight text-neutral-07">
                            Simply Unique<span className="text-neutral-04">/</span> <br className="hidden sm:block" />
                            Simply Better<span className="text-neutral-04">.</span>
                        </h1>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col items-start gap-4">
                        <p className="text-neutral-05 text-base sm:text-lg leading-relaxed">
                            <span className="font-semibold text-neutral-07">3legant</span> is a gift & decoration store based in HCMC. Est since 2019.
                        </p>
                        <button className="px-8 py-3 bg-black text-white rounded-lg font-medium text-sm hover:bg-neutral-08 transition-colors">
                            Shop Now
                        </button>
                    </div>
                </div>
            </section>
            </>
    );
}