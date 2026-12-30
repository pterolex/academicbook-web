import type { ReactNode } from "react";

// The frame of a sidebar block, with the class names and IDs of the old Drupal theme.
export function SidebarBlock({
  id,
  title,
  className = "block-block",
  children,
}: {
  id: string;
  title?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`${className} clearfix block`} id={id}>
      {title && <h2>{title}</h2>}
      <div className="content">{children}</div>
    </div>
  );
}
