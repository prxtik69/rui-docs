import {
    CodeBlock,
    DocsContent,
    DocsHeading,
    DocsLink,
    DocsParagraph,
    InlineCode,
} from "@/components/docs-content"

export default function ErrorHandlingPage() {
    return (
        <DocsContent>
            <DocsHeading level={1}>Errors and exception handling</DocsHeading>

            <DocsHeading level={2}>Read diagnostics</DocsHeading>
            <DocsParagraph>
                Syntax errors happen while Rui parses a file. Use <InlineCode>rui check program.rui</InlineCode> to see the file, line, column, and source caret without executing the program.
            </DocsParagraph>
            <CodeBlock>{`Syntax Error: Unexpected OP ('=') where a value was expected (at line 1, col 13)
  --> program.rui:1:13
  suppose n = = 5
              ^`}</CodeBlock>
            <DocsParagraph>
                Runtime failures include division by zero, undefined names, and mismatched argument counts. An uncaught runtime error exits with status 1. When it propagates through a function, the CLI prints Rui call frames.
            </DocsParagraph>
            <DocsParagraph>
                For errors in imported modules, the caret points to the module source. Each frame identifies its own call site. A missing module points to the import statement.
            </DocsParagraph>
            <CodeBlock>{`Rui Error: Division by zero (at line 4, col 22)
  --> math.rui:4:22
      return numerator / 0
                       ^
  at fail (main.rui:2:1)`}</CodeBlock>

            <DocsHeading level={2}>Catch runtime errors</DocsHeading>
            <DocsParagraph>
                <InlineCode>catch</InlineCode> receives a message string for an interpreter error. <InlineCode>finally</InlineCode> runs when the block finishes or exits early, including when the error propagates.
            </DocsParagraph>
            <CodeBlock>{`try
{
    write(10 / 0)
}
catch (message)
{
    write(message)
}
finally
{
    write("done")
}`}</CodeBlock>

            <DocsHeading level={2}>Throw values</DocsHeading>
            <DocsParagraph>
                Use <InlineCode>throw</InlineCode> to raise a Rui value. The catch variable receives that value directly.
            </DocsParagraph>
            <CodeBlock>{`try {
    throw {message: "not enough stock", available: 2}
} catch (problem) {
    write(problem.message)
    write(problem.available)
}`}</CodeBlock>
            <DocsParagraph>
                A <InlineCode>try</InlineCode> can also use <InlineCode>finally</InlineCode> alone for cleanup. See <DocsLink href="/docs/cli">CLI Usage</DocsLink> for command exit statuses.
            </DocsParagraph>
        </DocsContent>
    )
}
