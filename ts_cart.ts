export class TsCart {
  private items: string[] = [];
  tsAddItem(item: string): void {
    this.items.push(item);
  }
  tsRemoveItem(item: string): boolean {
    const i = this.items.indexOf(item);
    if (i < 0) return false;
    this.items.splice(i, 1);
    return true;
  }
}
