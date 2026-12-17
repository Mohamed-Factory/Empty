import React from "react";

export function ItemList({ items }: { items: string[] }) {
  return <ul>{items.map(i => <li>{i}</li>)}</ul>;
}

export const TagRow = ({ tags }: { tags: string[] }) => <p>{tags.map(t => <b>{t}</b>)}</p>;

export class ListHelper {
  countItems(items: string[]): number {
    return items.length;
  }

  firstItem(items: string[]): string {
    return items[0] ?? "none";
  }
}

export function afterTheMarkup(): string {
  return "LAST-FUNCTION-MARKER-42";
}
