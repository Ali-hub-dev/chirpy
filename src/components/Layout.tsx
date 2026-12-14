import type { ReactNode } from "react";
import "./Layout.css";

interface LayoutProps {
  header: ReactNode;
  sidebar: ReactNode;
  children: ReactNode;
}

export function Layout({ header, sidebar, children }: LayoutProps) {
  return (
    <div className="layout">
      {header}
      <div className="layout__columns">
        <main>{children}</main>
        <aside>{sidebar}</aside>
      </div>
    </div>
  );
}
