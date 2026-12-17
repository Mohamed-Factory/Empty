import React from "react";

type Item = { name: string; price: number };

export class CartPanel extends React.Component<{ items: Item[] }> {
  renderRow(item: Item) {
    return (
      <li className="row">
        <span>{item.name}</span>
        <b>{item.price.toFixed(2)}</b>
      </li>
    );
  }

  render() {
    const rows = this.props.items.map((i) => this.renderRow(i));
    return (
      <div className="cart">
        <h2>Cart / Basket</h2>
        <ul>{rows}</ul>
        <br />
        <p>Total: {this.totalPrice()}</p>
      </div>
    );
  }

  totalPrice(): number {
    return this.props.items.reduce((sum, i) => sum + i.price, 0);
  }
}

export function CartBadge({ count }: { count: number }) {
  return <span className="badge">{count} / 99</span>;
}

export const EmptyCart = () => (
  <div>
    <p>Your cart is empty.</p>
  </div>
);

export class CheckoutHelper {
  applyCoupon(code: string): number {
    return code === "SAVE10" ? 10 : 0;
  }

  shippingFee(total: number): number {
    return total > 50 ? 0 : 4.99;
  }
}

export function formatPrice<T extends number>(value: T): string {
  return `$${value.toFixed(2)}`;
}
