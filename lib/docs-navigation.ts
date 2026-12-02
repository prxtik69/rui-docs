export const docsGroups = [
    {
        title: "Get started",
        pages: [
            { title: "Installation", slug: "installation", summary: "Install Rui with npm and verify your setup." },
            { title: "Hello World", slug: "hello-world", summary: "Write and run your first Rui program." },
            { title: "Getting started", slug: "getting-started", summary: "Follow hands-on examples that introduce the language." },
        ],
    },
    {
        title: "Language",
        pages: [
            { title: "Language basics", slug: "language-basics", summary: "Syntax, blocks, statement endings, and multiline expressions." },
            { title: "Data types", slug: "data-types", summary: "Numbers, strings, booleans, null, arrays, and objects." },
            { title: "Variables", slug: "variables", summary: "Declare values with suppose, reassign them, and use destructuring and property aliases." },
            { title: "Operators", slug: "operators", summary: "Arithmetic, comparisons, precedence, and logical operators." },
            { title: "Functions", slug: "functions", summary: "Define functions, return values, and work with recursion, lambdas, and closures." },
            { title: "Booleans and logic", slug: "booleans", summary: "Truthiness, and, or, not, and truth tables." },
            { title: "Control flow", slug: "conditionals", summary: "Conditionals, while and until loops, for-in, break, and continue." },
            { title: "Comments", slug: "comments", summary: "Write line comments and multiline block comments." },
        ],
    },
    {
        title: "Reference",
        pages: [
            { title: "Arrays and objects", slug: "data-structures", summary: "Index and slice collections. Use map, filter, reduce, some, and every." },
            { title: "Strings", slug: "strings", summary: "String interpolation, indexing, slicing, and text methods." },
            { title: "Built-in functions", slug: "built-in-functions", summary: "Use write, input, length, type, math, and conversion functions." },
            { title: "Modules", slug: "modules", summary: "Use import, export, namespaces, and relative module paths." },
            { title: "Errors", slug: "errors", summary: "Read diagnostics and stack traces. Handle exceptions with try, catch, finally, and throw." },
        ],
    },
    {
        title: "Tools and resources",
        pages: [
            { title: "CLI usage", slug: "cli", summary: "Run Rui files, open the REPL, check syntax, and format code with fmt." },
            { title: "VS Code integration", slug: "vscode", summary: "Set up syntax highlighting and snippets for .rui files." },
            { title: "Examples", slug: "examples", summary: "Explore complete programs, including calculators, games, and text processing." },
            { title: "Recent additions", slug: "recent-additions", summary: "See the newest language, runtime, and tooling changes." },
            { title: "Changelog", slug: "releases", summary: "Read release history and version notes." },
            { title: "Contributing", slug: "contributing", summary: "Help improve Rui, suggest features, or report an issue." },
        ],
    },
]

export const docsPages = docsGroups.flatMap(group =>
    group.pages.map(page => ({ ...page, group: group.title, href: `/docs/${page.slug}` })),
)
