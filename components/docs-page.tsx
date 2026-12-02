"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowLeft, ArrowRight, ChevronDown, ChevronRight } from "lucide-react"
import { docsPages } from "@/lib/docs-navigation"

export type OutlineEntry = { id: string; title: string }

function OutlineLinks({ entries }: { entries: OutlineEntry[] }) {
    return (
        <ul>
            {entries.map(entry => <li key={entry.id}><a href={`#${entry.id}`}>{entry.title}</a></li>)}
        </ul>
    )
}

export function DocsPage({ children, outline }: { children: ReactNode; outline: OutlineEntry[] }) {
    const path = usePathname()
    const pageIndex = docsPages.findIndex(page => page.href === (path === "/docs/error-handling" ? "/docs/errors" : path))
    const page = docsPages[pageIndex]
    const previous = page ? docsPages[pageIndex - 1] : undefined
    const next = page ? docsPages[pageIndex + 1] : undefined

    return (
        <div className="docs-page">
            <div className="docs-reading">
                <nav aria-label="Breadcrumb" className="docs-breadcrumb">
                    <Link href="/docs/getting-started">Docs</Link>
                    {page && <><ChevronRight size={13} aria-hidden="true" /><span>{page.group}</span></>}
                </nav>
                {outline.length > 0 && (
                    <details className="mobile-outline">
                        <summary>On this page <ChevronDown size={16} aria-hidden="true" /></summary>
                        <nav aria-label="On this page"><OutlineLinks entries={outline} /></nav>
                    </details>
                )}
                <article className="docs-article">{children}</article>
                {(previous || next) && (
                    <nav className="docs-pagination" aria-label="Previous and next pages">
                        {previous && (
                            <Link href={previous.href} className="previous-page">
                                <span><ArrowLeft size={14} aria-hidden="true" /> Previous</span>
                                <strong>{previous.title}</strong>
                            </Link>
                        )}
                        {next && (
                            <Link href={next.href} className="next-page">
                                <span>Next <ArrowRight size={14} aria-hidden="true" /></span>
                                <strong>{next.title}</strong>
                            </Link>
                        )}
                    </nav>
                )}
            </div>
            {outline.length > 0 && (
                <aside className="docs-outline">
                    <nav aria-label="On this page">
                        <p>On this page</p>
                        <OutlineLinks entries={outline} />
                    </nav>
                </aside>
            )}
        </div>
    )
}
