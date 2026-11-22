import React from 'react'
import landingImage from "@/public/landing.png"
import Image from 'next/image';

export default function page() {
    return (
        <section className="flex place-content-center">
            <Image src={landingImage} alt="landing" className="" />
        </section>
    )
}
