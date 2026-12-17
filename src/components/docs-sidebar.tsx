"use client";

import type { Folder } from "fumadocs-core/page-tree";
import {
  SidebarFolder,
  SidebarFolderLink,
  SidebarFolderTrigger,
  useFolder,
  useFolderDepth,
} from "fumadocs-ui/components/sidebar/base";
import type { SidebarPageTreeComponents } from "fumadocs-ui/components/sidebar/page-tree";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

function containsPath(folder: Folder, pathname: string): boolean {
  if (folder.index?.url === pathname) return true;
  return folder.children.some((child) => {
    if (child.type === "folder") return containsPath(child, pathname);
    return child.type === "page" && child.url === pathname;
  });
}

function FolderContent({ children }: { children: React.ReactNode }) {
  const folder = useFolder();
  const depth = useFolderDepth();

  if (!folder?.open) return null;

  return (
    <div
      className={cn(
        "relative",
        depth === 1 &&
          "before:bg-fd-border before:absolute before:inset-y-1 before:inset-s-2.5 before:w-px before:content-['']",
      )}
    >
      <div className="flex flex-col gap-0.5 pt-0.5">{children}</div>
    </div>
  );
}

export function DocsSidebar({
  item,
  children,
}: Parameters<SidebarPageTreeComponents["Folder"]>[0]) {
  const pathname = usePathname();
  const depth = useFolderDepth();
  const rowClass = cn(
    "relative flex flex-row items-center gap-2 rounded-lg p-2 text-start wrap-anywhere text-fd-muted-foreground [&_svg]:size-4 [&_svg]:shrink-0",
    "hover:bg-fd-accent/50 hover:text-fd-accent-foreground/80",
  );
  const rowStyle = {
    paddingInlineStart: `calc(${2 + 3 * depth} * var(--spacing))`,
  };

  return (
    <SidebarFolder
      collapsible={item.collapsible}
      active={containsPath(item, pathname)}
      defaultOpen={item.defaultOpen}
    >
      {item.index ? (
        <SidebarFolderLink
          href={item.index.url}
          external={item.index.external}
          active={item.index.url === pathname}
          className={cn(
            rowClass,
            "data-[active=true]:bg-fd-primary/10 data-[active=true]:text-fd-primary w-full transition-colors hover:transition-none data-[active=true]:hover:transition-colors",
            depth > 0 &&
              "data-[active=true]:before:bg-fd-primary data-[active=true]:before:absolute data-[active=true]:before:inset-y-2.5 data-[active=true]:before:inset-s-2.5 data-[active=true]:before:w-px data-[active=true]:before:content-['']",
          )}
          style={rowStyle}
        >
          {item.icon}
          {item.name}
        </SidebarFolderLink>
      ) : (
        <SidebarFolderTrigger
          className={cn(
            rowClass,
            "w-full transition-colors hover:transition-none",
          )}
          style={rowStyle}
        >
          {item.icon}
          {item.name}
        </SidebarFolderTrigger>
      )}
      <FolderContent>{children}</FolderContent>
    </SidebarFolder>
  );
}
