"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { Check, Copy, FileCode2, Terminal } from "lucide-react"
import { textContent } from "@/lib/react-text"

async function copyText(text: string) {
    try {
        await navigator.clipboard.writeText(text)
        return true
    } catch {
        const previousFocus = document.activeElement
        const input = document.createElement("textarea")
        input.value = text
        input.setAttribute("readonly", "")
        input.style.position = "fixed"
        input.style.opacity = "0"
        document.body.append(input)
        try {
            input.select()
            return document.execCommand("copy")
        } catch {
            return false
        } finally {
            input.remove()
            if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true })
        }
    }
}

export function CopyButton({ text, label = "Copy code" }: { text: string; label?: string }) {
    const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle")
    const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
    useEffect(() => () => clearTimeout(timeout.current), [])

    async function handleCopy() {
        const copied = await copyText(text)
        clearTimeout(timeout.current)
        setStatus(copied ? "copied" : "failed")
        timeout.current = setTimeout(() => setStatus("idle"), 2000)
    }

    return (
        <button
            type="button"
            className="copy-button"
            data-copied={status === "copied" || undefined}
            title={label}
            aria-label={label}
            onClick={handleCopy}
        >
            {status === "copied" ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            <span className="sr-only" role="status">
                {status === "copied" ? "Copied to clipboard" : status === "failed" ? "Could not copy to clipboard" : ""}
            </span>
        </button>
    )
}

const ruiPattern = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(\b(?:suppose|define|if|else|until|while|for|in|break|continue|return|and|or|not|try|catch|finally|throw|import|export|as)\b)|(\b(?:true|false|null)\b)|(\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b)|(\b[A-Za-z_]\w*(?=\s*\())/g

const syntaxKinds = ["comment", "string", "keyword", "literal", "number", "call"]

export function HighlightedCode({ text }: { text: string }) {
    const tokens: ReactNode[] = []
    let cursor = 0
    for (const match of text.matchAll(ruiPattern)) {
        const start = match.index
        const kind = syntaxKinds.find((_, index) => match[index + 1] !== undefined)
        if (start > cursor) tokens.push(text.slice(cursor, start))
        tokens.push(<span key={start} className={`syntax-${kind}`}>{match[0]}</span>)
        cursor = start + match[0].length
    }
    tokens.push(text.slice(cursor))
    return <>{tokens}</>
}

type CodeLanguage = "rui" | "shell" | "text"

function inferLanguage(text: string): CodeLanguage {
    const first = text.trimStart()
    if (/^(?:\$ |# |rui(?:\s|$)|npm\s|npx\s|bun\s|node\s|git\s|pnpm\s|yarn\s|code\s|cd\s)/.test(first)) return "shell"
    if (/^(?:\/\/|\/\*|suppose\b|define\b|write\s*\(|if\s*\(|while\s*\(|until\s*\(|for\s*\(|try\b|import\b|export\b|throw\b|assert\s*\()/.test(first)) return "rui"
    return "text"
}

export function CodeBlock({ children, className, language }: { children: ReactNode; className?: string; language?: CodeLanguage }) {
    const text = textContent(children)
    const kind = language ?? inferLanguage(text)

    return (
        <div className={`code-block${className ? ` ${className}` : ""}`}>
            <div className="code-toolbar">
                <span>{kind === "shell" ? <Terminal size={15} /> : <FileCode2 size={15} />} {kind === "rui" ? "Rui" : kind === "shell" ? "Terminal" : "Text"}</span>
                <CopyButton text={text} />
            </div>
            <pre tabIndex={0}><code>{kind === "rui" ? <HighlightedCode text={text} /> : text}</code></pre>
        </div>
    )
}
