"use client"

import { useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { PanelLeft, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { docsGroups } from "@/lib/docs-navigation"

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
    const pathname = usePathname()
    const current = pathname === "/docs/error-handling" ? "/docs/errors" : pathname

    return (
        <nav className="docs-nav" aria-label="Documentation">
            {docsGroups.map(group => (
                <div className="docs-nav-group" key={group.title}>
                    <p>{group.title}</p>
                    <ul>
                        {group.pages.map(page => {
                            const href = `/docs/${page.slug}`
                            return (
                                <li key={page.slug}>
                                    <Link href={href} aria-current={current === href ? "page" : undefined} onClick={onNavigate}>
                                        {page.title}
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>
                </div>
            ))}
        </nav>
    )
}

export function MobileSidebar() {
    const [open, setOpen] = useState(false)

    return (
        <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
                <button type="button" className="mobile-docs-trigger">
                    <PanelLeft size={17} aria-hidden="true" />
                    Menu
                </button>
            </Dialog.Trigger>
            <Dialog.Portal>
                <Dialog.Overlay className="dialog-overlay" />
                <Dialog.Content className="docs-drawer" aria-describedby={undefined}>
                    <div className="docs-drawer-heading">
                        <Dialog.Title>Documentation</Dialog.Title>
                        <Dialog.Close className="icon-button" aria-label="Close documentation menu">
                            <X size={19} />
                        </Dialog.Close>
                    </div>
                    <Sidebar onNavigate={() => setOpen(false)} />
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}
