"use client"
import Link from "next/link"
import {useParams } from "next/navigation"

export default function Nav() {
    const {locale} = useParams();

    return (
        <nav style={{padding:"1rem", borderBottom: "1px solid #eee"}}>
            <Link href={`/${locale}`}>Home</Link>
            <Link href={`/${locale}/about`}>about</Link>
            <Link href={`/${locale}/products/123`}>Product123</Link>
            <Link href={`/${locale}/blog/hello-world`}>Blog POst</Link>
        </nav>
    )
}