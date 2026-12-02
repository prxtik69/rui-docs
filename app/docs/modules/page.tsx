import {
    CodeBlock,
    DocsContent,
    DocsHeading,
    DocsLink,
    DocsParagraph,
    InlineCode,
} from "@/components/docs-content"

export default function ModulesPage() {
    return (
        <DocsContent>
            <DocsHeading level={1}>Modules</DocsHeading>
            <DocsParagraph>
                Use <InlineCode>export</InlineCode> before a top-level <InlineCode>define</InlineCode> or <InlineCode>suppose</InlineCode> to share it with another file. An import gives those exported names a namespace.
            </DocsParagraph>

            <DocsHeading level={2}>Export and import</DocsHeading>
            <DocsParagraph>Save this as <InlineCode>math.rui</InlineCode>.</DocsParagraph>
            <CodeBlock>{`export define add(a, b) {
    return a + b
}

export suppose [minimum, maximum] = [0, 100]
suppose internalLabel = "math"`}</CodeBlock>

            <DocsParagraph>Save this as <InlineCode>main.rui</InlineCode> in the same directory.</DocsParagraph>
            <CodeBlock>{`import "./math" as math

write(math.add(2, 3))   // 5
write(math.maximum)     // 100`}</CodeBlock>
            <DocsParagraph>
                Run <InlineCode>rui main.rui</InlineCode>. The <InlineCode>.rui</InlineCode> extension is optional on imports. Only exported names are accessible through the namespace.
            </DocsParagraph>
            <DocsParagraph>
                An exported <DocsLink href="/docs/variables">destructuring pattern</DocsLink> exposes its local binding names. For example, <InlineCode>{'export suppose {name: label} = {name: "Ada"}'}</InlineCode> exports <InlineCode>label</InlineCode>.
            </DocsParagraph>

            <DocsHeading level={2}>How paths and caching work</DocsHeading>
            <DocsParagraph>
                An import resolves relative to the file containing it, including inside a function later called from another file. In the REPL and <InlineCode>rui -e</InlineCode>, imports in the entered code resolve from the current working directory.
            </DocsParagraph>
            <DocsParagraph>
                Rui evaluates a module once per interpreter session and reuses its exports on later imports. If modules import each other while loading, the diagnostic points to the import that closes the cycle. See <DocsLink href="/docs/errors">Errors</DocsLink> for examples of module diagnostics.
            </DocsParagraph>
        </DocsContent>
    )
}
