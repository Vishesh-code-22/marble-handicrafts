import Link from "next/link";
import Container from "./Container";

export default function Navbar() {
    return (
        <Container className="sticky top-0 z-50 bg-marble shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
            <nav className="flex justify-between items-center h-20 w-full">
                <div>
                    <Link href={"/"}>
                        <h2 className="text-2xl font-bold tracking-wider text-black">
                            Marble Handicrafts
                        </h2>
                    </Link>
                </div>
                <ul className="flex space-x-8">
                    <li>
                        <Link href="/">Home</Link>
                    </li>
                    <li>
                        <Link href="/products">Categories</Link>
                    </li>
                    <li>
                        <Link href="/about">About</Link>
                    </li>
                    <li>
                        <Link href="/contact">Contact</Link>
                    </li>
                </ul>
            </nav>
        </Container>
    );
}
