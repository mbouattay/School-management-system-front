import SidebarItem from "../SidebarItem/SidebarItem";
import type { ReactNode } from "react";

export type SidebarItemType = {
  label: string;
  icon: ReactNode;
  to: string;
};

export type SidebarItemListeProps = {
  items: SidebarItemType[];
};

const SidebarItemListe = ({ items }: SidebarItemListeProps) => {
  return (
    <>
      {items.map((item, idx) => (
        <SidebarItem key={item.label + idx} {...item} />
      ))}
    </>
  );
};

export default SidebarItemListe;
