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
                        <a href="#">Home</a>
                    </li>
                    <li>
                        <a href="#">Categories</a>
                    </li>
                    <li>
                        <a href="#">About</a>
                    </li>
                    <li>
                        <a href="#">Contact</a>
                    </li>
                </ul>
            </nav>
        </Container>
    );
}
