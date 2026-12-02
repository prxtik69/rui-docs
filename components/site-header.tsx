import Image from "next/image"
import Link from "next/link"
import { Github } from "lucide-react"
import { DocsSearch } from "@/components/docs-search"
import { ThemeToggle } from "@/components/theme-toggle"

const repository = "https://github.com/WeLabs-in/rui-lang"

export function Brand() {
    return (
        <Link href="/" className="brand" aria-label="Rui home">
            <Image src="/logo.svg" width={32} height={32} alt="" />
            <span>Rui</span>
        </Link>
    )
}

export function SiteHeader() {
    return (
        <header className="site-header">
            <a href="#main-content" className="skip-link">Skip to content</a>
            <div className="site-header-inner">
                <Brand />
                <nav className="site-navigation" aria-label="Main navigation">
                    <Link href="/docs/getting-started">Docs</Link>
                    <Link href="/docs/examples">Examples</Link>
                    <Link href="/docs/releases">Changelog</Link>
                </nav>
                <div className="header-tools">
                    <DocsSearch />
                    <a href={repository} className="icon-button github-link" aria-label="Rui on GitHub" title="Rui on GitHub">
                        <Github size={19} aria-hidden="true" />
                    </a>
                    <ThemeToggle />
                </div>
            </div>
        </header>
    )
}
