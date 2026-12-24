"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkProps {
    href: string;
    children: React.ReactNode;
    className?: string;
    activeClassName?: string;
    inactiveClassName?: string;
}

function NavLinkInner({
    href,
    children,
    className = "",
    activeClassName = "text-neutral-07 font-medium",
    inactiveClassName = "text-neutral-04 hover:text-neutral-07",
}: NavLinkProps) {
    const pathname = usePathname();
    const isActive =
        href === "/"
            ? pathname === "/"
            : pathname === href || pathname.startsWith(`${href}/`);

    return (
        <Link
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`${className} ${isActive ? activeClassName : inactiveClassName}`.trim()}
        >
            {children}
        </Link>
    );
}

export default function NavLink({
    href,
    children,
    className = "",
    activeClassName = "text-neutral-07 font-medium",
    inactiveClassName = "text-neutral-04 hover:text-neutral-07",
}: NavLinkProps) {
    return (
        <Suspense
            fallback={
                <Link href={href} className={`${className} ${inactiveClassName}`.trim()}>
                    {children}
                </Link>
            }
        >
            <NavLinkInner
                href={href}
                className={className}
                activeClassName={activeClassName}
                inactiveClassName={inactiveClassName}
            >
                {children}
            </NavLinkInner>
        </Suspense>
    );
}