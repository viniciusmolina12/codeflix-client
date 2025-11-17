import Link from "next/link";

const NavLinks = () => {
    return (
        <ul className="hidden md:space-x-4 md:flex">
            <Link href="/">Home</Link>
            <Link href="/search?genre=Comedy">Comedy</Link>
            <Link href="/search?genre=Action">Action</Link>
            <Link href="/search?genre=Drama">Drama</Link>
        </ul>
    );
}
export { NavLinks };