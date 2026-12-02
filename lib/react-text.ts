import { Children, isValidElement, type ReactNode } from "react"

export function textContent(node: ReactNode): string {
    return Children.toArray(node).map(child => {
        if (typeof child === "string" || typeof child === "number") return String(child)
        if (isValidElement<{ children?: ReactNode }>(child)) {
            return child.type === "br" ? "\n" : textContent(child.props.children)
        }
        return ""
    }).join("")
}
