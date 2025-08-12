import Image from "next/image"
import Link from "next/link"
import NavItems from "./NavItems"
import { ModeToggle } from "./ThemeToggle"
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs"
import { Button } from "./ui/button"

const Navbar = () => {
    return (
        <nav className="navbar">
            <Link href="/">
                <div className="flex items-center gap-2.5 cursor-pointer">
                    <Image
                        src="/images/logo.svg"
                        alt="logo"
                        width={46}
                        height={46}
                    />
                </div>
            </Link>
            <div className="flex items-center gap-8">
                <NavItems />

                <ModeToggle />
                <SignedOut>
                    <div className="flex items-center gap-2">
                        <SignInButton>
                            <Button variant="outline">
                                Sign In
                            </Button>
                        </SignInButton>
                    </div>
                </SignedOut>
                <SignedIn>
                    <UserButton />
                </SignedIn>
            </div>
        </nav>
    )
}

export default Navbar
