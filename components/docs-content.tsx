import { Children, cloneElement, isValidElement, type ReactNode } from "react"
import Link from "next/link"
import { Link2 } from "lucide-react"
import { DocsPage, type OutlineEntry } from "@/components/docs-page"
import { textContent } from "@/lib/react-text"

export { CodeBlock } from "@/components/code-block"

type HeadingProps = { level: 1 | 2 | 3 | 4; children: ReactNode; id?: string }

export function DocsContent({ children }: { children: ReactNode }) {
    const outline: OutlineEntry[] = []
    const usedIds = new Set<string>()
    const content = Children.map(children, child => {
        if (!isValidElement<HeadingProps>(child) || child.type !== DocsHeading || child.props.level === 1) return child
        const title = textContent(child.props.children).trim()
        const base = title.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_-]+/g, "-") || "section"
        let id = base
        for (let count = 2; usedIds.has(id); count++) id = `${base}-${count}`
        usedIds.add(id)
        if (child.props.level === 2) outline.push({ id, title })
        return cloneElement(child, { id })
    })

    return <DocsPage outline={outline}>{content}</DocsPage>
}

export function DocsHeading({ level, children, id }: HeadingProps) {
    const Tag = `h${level}` as const
    return (
        <Tag id={id}>
            {children}
            {id && (
                <a href={`#${id}`} aria-label={`Link to ${textContent(children).trim()}`} className="heading-anchor">
                    <Link2 size={16} aria-hidden="true" />
                </a>
            )}
        </Tag>
    )
}

export function InlineCode({ children }: { children: ReactNode }) {
    return <code className="inline-code">{children}</code>
}

export function DocsLink({ href, children }: { href: string; children: ReactNode }) {
    return <Link href={href}>{children}</Link>
}

export function DocsParagraph({ children }: { children: ReactNode }) {
    return <p>{children}</p>
}

export function DocsList({ children, ordered = false }: { children: ReactNode; ordered?: boolean }) {
    const Tag = ordered ? "ol" : "ul"
    return <Tag className="docs-list">{children}</Tag>
}

export function DocsListItem({ children }: { children: ReactNode }) {
    return <li>{children}</li>
}

export function DocsStrong({ children }: { children: ReactNode }) {
    return <strong>{children}</strong>
}
