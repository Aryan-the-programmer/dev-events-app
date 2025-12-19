import Link from "next/link";
import Image from "next/image";
const Navbar = () => {
  return (
    <header>
        <nav>
            <Link href="/" className="logo">
                <Image src="/icons/logo.png" alt="DevEvent Logo" width={24} height={24} />
                <p>DevEvents</p>
            </Link>

            <ul>
                <Link href="/">Home</Link>
                <Link href="/">Event</Link>
                <Link href="/">Create An Event</Link>
            </ul>

        </nav>
    </header>
  )

}

export default Navbar