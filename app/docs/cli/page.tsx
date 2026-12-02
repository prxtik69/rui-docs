import {
    CodeBlock,
    DocsContent,
    DocsHeading,
    DocsLink,
    DocsParagraph,
    InlineCode,
} from "@/components/docs-content"

export default function CLIPage() {
    return (
        <DocsContent>
            <DocsHeading level={1}>CLI Usage</DocsHeading>

            <DocsHeading level={2}>Run Rui code</DocsHeading>
            <CodeBlock>{`rui program.rui
rui -e 'write("Hello, Rui!")'
rui --version
rui --help`}</CodeBlock>
            <DocsParagraph>
                Pass one file or one quoted expression or program after <InlineCode>-e</InlineCode> (also <InlineCode>--eval</InlineCode>). Use <InlineCode>rui -- -example.rui</InlineCode> for a filename that starts with a dash.
            </DocsParagraph>

            <DocsHeading level={2}>Interactive session</DocsHeading>
            <DocsParagraph>
                Run <InlineCode>rui</InlineCode> with no arguments to open the REPL. Definitions persist across entries, bare expressions print their values, and an open block can span multiple lines. Type <InlineCode>.help</InlineCode> for help or <InlineCode>.exit</InlineCode> to quit.
            </DocsParagraph>
            <CodeBlock>{`rui> suppose name = "Ada"
rui> "Hello, {name}!"
Hello, Ada!
rui> .exit`}</CodeBlock>

            <DocsHeading level={2}>Check syntax without running</DocsHeading>
            <CodeBlock>{`rui check program.rui`}</CodeBlock>
            <DocsParagraph>
                <InlineCode>check</InlineCode> parses the specified file. It exits with status 0 for valid syntax or status 1 with a diagnostic for syntax and file-read errors. Runtime evaluation and module loading happen when you run the program.
            </DocsParagraph>

            <DocsHeading level={2}>Format a file</DocsHeading>
            <CodeBlock>{`rui fmt program.rui
rui fmt --write program.rui
rui fmt --check program.rui`}</CodeBlock>
            <DocsParagraph>
                The default format command prints to standard output. <InlineCode>--write</InlineCode> formats the file in place. <InlineCode>--check</InlineCode> exits with status 1 if the file needs formatting. The formatter preserves comments and retains the layout of statements with comments embedded in expressions or headers.
            </DocsParagraph>

            <DocsParagraph>
                For diagnostic examples, see <DocsLink href="/docs/errors">Errors</DocsLink>.
            </DocsParagraph>
        </DocsContent>
    )
}
