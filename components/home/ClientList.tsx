// The Clients popup: one centred block of names with a dot between neighbours on the same row.
// Each dot sits in the gap after a name, outside the layout, so hiding it never moves a name;
// after layout (and on resize or font load) the dots that end a row are hidden.
import { useLayoutEffect, useRef } from "react";
import { CLIENTS } from "./clients";

export function ClientList() {
  const list = useRef<HTMLUListElement>(null);
  useLayoutEffect(() => {
    const element = list.current;
    if (!element) return;
    const update = () => {
      const items = [...element.children] as HTMLElement[];
      items.forEach((item, index) => {
        const next = items[index + 1];
        item.classList.toggle("is-row-end", !next || next.offsetTop !== item.offsetTop);
      });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    document.fonts?.ready.then(update);
    return () => observer.disconnect();
  }, []);
  return <ul ref={list} className="client-list">
    {CLIENTS.map((name) => <li key={name}>{name}</li>)}
  </ul>;
}
