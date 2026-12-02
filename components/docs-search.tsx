"use client"

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { ArrowRight, FileText, Search, X } from "lucide-react"
import { useRouter } from "next/navigation"
import { docsPages } from "@/lib/docs-navigation"

function searchPages(query: string) {
    const words = query.toLowerCase().match(/[\w]+/g) ?? []
    if (!words.length) return docsPages.slice(0, 5)

    return docsPages
        .map(page => {
            const title = page.title.toLowerCase()
            const text = `${title} ${page.summary.toLowerCase()} ${page.slug}`
            if (!words.every(word => text.includes(word))) return { page, score: 0 }
            return { page, score: 1 + words.filter(word => title.includes(word)).length }
        })
        .filter(result => result.score > 0)
        .sort((a, b) => b.score - a.score)
        .map(result => result.page)
}

export function DocsSearch() {
    const router = useRouter()
    const listId = useId()
    const [open, setOpen] = useState(false)
    const [query, setQuery] = useState("")
    const [selected, setSelected] = useState(0)
    const activeOption = useRef<HTMLLIElement>(null)
    const results = searchPages(query)

    function setDialogOpen(value: boolean) {
        if (value) {
            setQuery("")
            setSelected(0)
        }
        setOpen(value)
    }

    useEffect(() => {
        function onShortcut(event: globalThis.KeyboardEvent) {
            if (event.defaultPrevented || event.isComposing) return
            const target = event.target
            const editing = target instanceof HTMLElement &&
                (target.isContentEditable || target.matches("input, textarea, select"))
            const modifier = event.metaKey || event.ctrlKey
            if ((modifier && event.key.toLowerCase() === "k") ||
                (event.key === "/" && !modifier && !event.altKey && !editing)) {
                event.preventDefault()
                setDialogOpen(true)
            }
        }
        window.addEventListener("keydown", onShortcut)
        return () => window.removeEventListener("keydown", onShortcut)
    }, [])

    useEffect(() => {
        activeOption.current?.scrollIntoView({ block: "nearest" })
    }, [selected])

    function navigate(href: string) {
        setDialogOpen(false)
        router.push(href)
    }

    function onInputKey(event: KeyboardEvent<HTMLInputElement>) {
        if (!results.length || event.nativeEvent.isComposing) return
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault()
            const delta = event.key === "ArrowDown" ? 1 : -1
            setSelected(index => (index + delta + results.length) % results.length)
        }
        if (event.key === "Enter") {
            event.preventDefault()
            navigate(results[selected].href)
        }
    }

    return (
        <Dialog.Root open={open} onOpenChange={setDialogOpen}>
            <Dialog.Trigger asChild>
                <button type="button" className="search-trigger" aria-label="Search documentation" aria-keyshortcuts="/ Control+k Meta+k">
                    <Search size={17} aria-hidden="true" />
                    <span>Search docs</span>
                    <kbd>/</kbd>
                </button>
            </Dialog.Trigger>
            <Dialog.Portal>
                <Dialog.Overlay className="dialog-overlay" />
                <Dialog.Content className="search-dialog" aria-describedby={undefined}>
                    <Dialog.Title className="sr-only">Search documentation</Dialog.Title>
                    <div className="search-field">
                        <Search size={20} aria-hidden="true" />
                        <input
                            role="combobox"
                            aria-label="Find a documentation topic"
                            aria-expanded={true}
                            aria-controls={listId}
                            aria-autocomplete="list"
                            aria-activedescendant={results.length ? `${listId}-${selected}` : undefined}
                            placeholder="Search for a topic…"
                            autoComplete="off"
                            value={query}
                            onChange={event => { setQuery(event.target.value); setSelected(0) }}
                            onKeyDown={onInputKey}
                        />
                        <Dialog.Close className="icon-button" aria-label="Close search"><X size={17} /></Dialog.Close>
                    </div>
                    <div className="search-body">
                        {!query.trim() && <p className="search-caption">Suggested topics</p>}
                        <ul id={listId} role="listbox" aria-label="Documentation topics">
                            {results.map((page, index) => (
                                <li
                                    key={page.slug}
                                    id={`${listId}-${index}`}
                                    role="option"
                                    aria-selected={index === selected}
                                    ref={index === selected ? activeOption : undefined}
                                    onMouseMove={() => setSelected(index)}
                                    onClick={() => navigate(page.href)}
                                >
                                    <FileText size={18} aria-hidden="true" />
                                    <span><strong>{page.title}</strong><span>{page.summary}</span></span>
                                    <ArrowRight size={15} aria-hidden="true" />
                                </li>
                            ))}
                        </ul>
                        {!results.length && <p className="search-empty" role="status">No topics match “{query.trim()}”.</p>}
                    </div>
                    <div className="search-keys"><span><kbd>↑</kbd> <kbd>↓</kbd> Navigate</span><span><kbd>Enter</kbd> Open</span><span><kbd>Esc</kbd> Close</span></div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}
