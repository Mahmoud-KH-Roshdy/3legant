"use client"
import Link from 'next/link';
export default function Nav() {

    return (
        <section>
            <nav>
                <ul className=" flex justify-center items-center gap-9 ">
                    <li className="text-neutral-07">
                        <Link href="/">Home</Link>
                    </li>
                    <li className="text-neutral-04">
                        <Link href="/shop">Shop</Link>
                    </li>
                    <li className="text-neutral-04">
                        <Link href="/about">About</Link>
                    </li>
                    <li className="text-neutral-04">
                        <Link href="/contact">Contact Us</Link>
                    </li>
                </ul>
            </nav>
        </section>)
}
