import React from "react";


export class JsxCartPanel extends React.Component {
  renderRow(item) {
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

  totalPrice() {
    return this.props.items.reduce((sum, i) => sum + i.price, 0);
  }
}

export function JsxCartBadge({ count }) {
  return <span className="badge">{count} / 99</span>;
}

export const JsxEmptyCart = () => (
  <div>
    <p>Your cart is empty.</p>
  </div>
);

export class JsxCheckoutHelper {
  applyCoupon(code) {
    return code === "SAVE10" ? 10 : 0;
  }

  shippingFee(total) {
    return total > 50 ? 0 : 4.99;
  }
}

export function jsxFormatPrice(value) {
  return `$${value.toFixed(2)}`;
}
