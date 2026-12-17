"use client";

import type { Folder } from "fumadocs-core/page-tree";
import type { SidebarPageTreeComponents } from "fumadocs-ui/components/sidebar/page-tree";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

function containsPath(folder: Folder, pathname: string): boolean {
  if (folder.index?.url === pathname) return true;
  return folder.children.some((child) => {
    if (child.type === "folder") return containsPath(child, pathname);
    return child.type === "page" && child.url === pathname;
  });
}

export function DocsSidebar(
  props: Parameters<SidebarPageTreeComponents["Folder"]>[0],
) {
  const pathname = usePathname();
  return <DocsSidebarFolder key={pathname} {...props} pathname={pathname} />;
}

function DocsSidebarFolder({
  item,
  children,
  pathname,
}: Parameters<SidebarPageTreeComponents["Folder"]>[0] & { pathname: string }) {
  const active = containsPath(item, pathname);
  const [open, setOpen] = useState(active || item.defaultOpen === true);

  return (
    <div>
      <div className="text-fd-muted-foreground hover:bg-fd-accent/50 flex items-center rounded-lg">
        {item.index && (
          <Link
            href={item.index.url}
            className="flex flex-1 items-center gap-2 p-2"
          >
            {item.icon}
            {item.name}
          </Link>
        )}
        {item.collapsible !== false ? (
          <button
            type="button"
            aria-expanded={open}
            aria-label={item.index ? "Toggle folder" : undefined}
            onClick={() => setOpen(!open)}
            className={
              item.index ? "p-2" : "flex flex-1 items-center gap-2 p-2"
            }
          >
            {!item.index && (
              <>
                {item.icon}
                {item.name}
              </>
            )}
            <ChevronRight
              className={open ? "ms-auto size-4 rotate-90" : "ms-auto size-4"}
            />
          </button>
        ) : !item.index ? (
          <span className="p-2">
            {item.icon}
            {item.name}
          </span>
        ) : null}
      </div>
      {(open || item.collapsible === false) && (
        <div className="ps-3">{children}</div>
      )}
    </div>
  );
}
