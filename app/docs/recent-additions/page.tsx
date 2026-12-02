import {
    DocsContent,
    DocsHeading,
    DocsLink,
    DocsList,
    DocsListItem,
    DocsParagraph,
    InlineCode,
} from "@/components/docs-content"

export default function RecentAdditionsPage() {
    return (
        <DocsContent>
            <DocsHeading level={1}>Recent Additions</DocsHeading>
            <DocsParagraph>Changes in the current Rui source tree.</DocsParagraph>
            <DocsList>
                <DocsListItem><DocsLink href="/docs/cli">CLI</DocsLink> adds <InlineCode>rui check</InlineCode> for syntax validation. The formatter preserves comments and the CLI reports invalid arguments and file errors.</DocsListItem>
                <DocsListItem><DocsLink href="/docs/conditionals">Control flow</DocsLink> accepts line breaks before block bodies and between clauses. <DocsLink href="/docs/language-basics">Expressions</DocsLink> can span lines after operators and within headers, indexes, and slices.</DocsListItem>
                <DocsListItem><DocsLink href="/docs/strings">String interpolation</DocsLink> supports nested interpolation and handles braces inside comments.</DocsListItem>
                <DocsListItem><DocsLink href="/docs/modules">Modules</DocsLink> resolve imports inside functions from the file where the function was defined. <DocsLink href="/docs/errors">Diagnostics</DocsLink> show the originating file and call sites.</DocsListItem>
                <DocsListItem><DocsLink href="/docs/data-structures">Arrays</DocsLink> add short-circuiting <InlineCode>some</InlineCode> and <InlineCode>every</InlineCode>. Callback arity is checked before iteration, and unary built-ins can be callbacks.</DocsListItem>
                <DocsListItem><DocsLink href="/docs/variables">Object destructuring</DocsLink> supports aliases and quoted keys.</DocsListItem>
                <DocsListItem><DocsLink href="/docs/built-in-functions">Input</DocsLink> preserves UTF-8 characters across read boundaries.</DocsListItem>
            </DocsList>
        </DocsContent>
    )
}
