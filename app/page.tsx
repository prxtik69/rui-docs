import Link from "next/link"
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Braces, Terminal } from "lucide-react"
import { CopyButton } from "@/components/code-block"
import { LanguageDemo } from "@/components/language-demo"
import { Brand } from "@/components/site-header"

const installCommand = "npm install -g rui-lang"
const firstCommand = `rui -e 'write("Hello, Rui!")'`

const topics = [
    {
        title: "Get started",
        description: "Install Rui and run your first program.",
        href: "/docs/installation",
        icon: ArrowDownToLine,
    },
    {
        title: "Learn the language",
        description: "Explore variables, functions, control flow, and more.",
        href: "/docs/language-basics",
        icon: Braces,
    },
    {
        title: "Use the CLI",
        description: "Run, check, and format Rui files from your terminal.",
        href: "/docs/cli",
        icon: Terminal,
    },
]

export default function Home() {
    return (
        <>
            <main id="main-content" tabIndex={-1}>
                <section className="home-hero">
                    <div className="home-container hero-layout">
                        <div className="hero-copy">
                            <p className="hero-category"><span aria-hidden="true" /> The Rui programming language</p>
                            <h1>Learn to code<br className="hero-break" /> <span>with Rui.</span></h1>
                            <p className="hero-description">Rui is a lightweight language with readable syntax and a simple command-line tool. Write your first program in a few lines.</p>
                            <div className="hero-actions">
                                <Link href="/docs/installation" className="action action-primary">Get started <ArrowRight size={17} aria-hidden="true" /></Link>
                                <Link href="/docs/examples" className="action action-secondary">See examples</Link>
                            </div>
                            <div className="install-command">
                                <Terminal size={17} aria-hidden="true" />
                                <code>{installCommand}</code>
                                <CopyButton text={installCommand} label="Copy install command" />
                            </div>
                        </div>
                        <LanguageDemo />
                    </div>
                </section>

                <section className="home-container home-topics" aria-labelledby="explore">
                    <h2 id="explore">Explore the documentation</h2>
                    <div className="topic-grid">
                        {topics.map(topic => (
                            <Link href={topic.href} className="topic-card" key={topic.href}>
                                <span className="topic-icon"><topic.icon size={21} aria-hidden="true" /></span>
                                <ArrowUpRight size={17} className="topic-arrow" aria-hidden="true" />
                                <h3>{topic.title}</h3>
                                <p>{topic.description}</p>
                            </Link>
                        ))}
                    </div>
                </section>

                <section className="home-container home-first-program" aria-labelledby="first-program">
                    <div className="first-program-panel">
                        <div>
                            <h2 id="first-program">Run your first program</h2>
                            <p>With Rui installed, run a line of code directly from your terminal.</p>
                            <Link href="/docs/hello-world" className="text-action">Write a Rui file <ArrowRight size={16} aria-hidden="true" /></Link>
                        </div>
                        <div className="quick-terminal">
                            <div className="code-toolbar">
                                <span><Terminal size={15} aria-hidden="true" /> Terminal</span>
                                <CopyButton text={firstCommand} label="Copy Hello World command" />
                            </div>
                            <pre><code>{firstCommand}</code></pre>
                            <p>Hello, Rui!</p>
                        </div>
                    </div>
                </section>
            </main>
            <footer className="site-footer">
                <div className="home-container footer-layout">
                    <Brand />
                    <p>Created by <a href="https://pratik.kurolabs.in">Pratik</a> at <a href="https://kurolabs.in">KuroLabs</a></p>
                    <nav aria-label="Footer">
                        <Link href="/docs/getting-started">Docs</Link>
                        <Link href="/docs/contributing">Contribute</Link>
                        <Link href="/docs/releases">Changelog</Link>
                    </nav>
                </div>
            </footer>
        </>
    )
}
