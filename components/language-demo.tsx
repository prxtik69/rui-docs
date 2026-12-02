"use client"

import { useId, useRef, useState, type KeyboardEvent } from "react"
import { FileCode2, Terminal } from "lucide-react"
import { CopyButton, HighlightedCode } from "@/components/code-block"

const examples = [
    {
        title: "Hello world",
        file: "hello.rui",
        code: `suppose name = "Ada"

define greet(person) {
    return "Hello, {person}!"
}

write(greet(name))`,
        output: "Hello, Ada!",
    },
    {
        title: "Arrays",
        file: "arrays.rui",
        code: `suppose scores = [78, 92, 85, 66]

suppose passing = scores.filter(define(score) {
    return score >= 80
})

write(passing)`,
        output: "[92, 85]",
    },
    {
        title: "Control flow",
        file: "loops.rui",
        code: `suppose colors = ["mint", "jade", "pine"]

for (index, color in colors) {
    write(index + 1, color)
}`,
        output: "1 mint\n2 jade\n3 pine",
    },
]

export function LanguageDemo() {
    const [active, setActive] = useState(0)
    const id = useId()
    const buttons = useRef<(HTMLButtonElement | null)[]>([])

    function onTabKey(event: KeyboardEvent<HTMLButtonElement>) {
        const last = examples.length - 1
        let next: number
        switch (event.key) {
            case "ArrowLeft": next = active === 0 ? last : active - 1; break
            case "ArrowRight": next = active === last ? 0 : active + 1; break
            case "Home": next = 0; break
            case "End": next = last; break
            default: return
        }
        event.preventDefault()
        setActive(next)
        buttons.current[next]?.focus()
    }

    return (
        <div className="demo-stage">
            <div className="language-demo">
                <div role="tablist" aria-label="Rui examples" className="demo-tabs">
                    {examples.map((item, index) => (
                        <button
                            id={`${id}-tab-${index}`}
                            key={item.file}
                            ref={button => { buttons.current[index] = button }}
                            role="tab"
                            type="button"
                            aria-selected={active === index}
                            aria-controls={`${id}-panel-${index}`}
                            tabIndex={active === index ? 0 : -1}
                            onClick={() => setActive(index)}
                            onKeyDown={onTabKey}
                        >
                            {item.title}
                        </button>
                    ))}
                </div>
                {examples.map((example, index) => (
                    <div key={example.file} id={`${id}-panel-${index}`} role="tabpanel" aria-labelledby={`${id}-tab-${index}`} hidden={index !== active}>
                        <div className="code-toolbar demo-toolbar">
                            <span><FileCode2 size={15} aria-hidden="true" /> {example.file}</span>
                            <CopyButton text={example.code} label={`Copy ${example.file}`} />
                        </div>
                        <div className="demo-source">
                            <ol aria-hidden="true">{example.code.split("\n").map((_, line) => <li key={line}>{line + 1}</li>)}</ol>
                            <pre tabIndex={0}><code><HighlightedCode text={example.code} /></code></pre>
                        </div>
                        <div className="demo-output">
                            <span><Terminal size={14} aria-hidden="true" /> Output</span>
                            <pre>{example.output}</pre>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
