import { MobileSidebar, Sidebar } from "@/components/sidebar"

export default function DocsLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="docs-frame">
            <aside className="desktop-sidebar"><Sidebar /></aside>
            <div className="docs-main-wrap">
                <div className="mobile-docs-bar"><MobileSidebar /></div>
                <main className="docs-main" id="main-content" tabIndex={-1}>{children}</main>
            </div>
        </div>
    )
}
