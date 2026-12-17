"""Bakery menu, pricing and order rules for the TT-282 index test."""

# Values at the TOP of the file
PRICES = {
    "croissant": 2.75,
    "pain_au_chocolat": 3.40,
    "sourdough_loaf": 8.90,
    "cinnamon_roll": 4.15,
}

OPENING_HOURS = {"weekday": "07:00-18:00", "weekend": "08:00-15:00"}


def get_price(item):
    """Return the price of one item, or None if it is not on the menu."""
    return PRICES.get(item)


def build_receipt(order, customer_name, discount_code=None, loyalty_points=0):
    """Build a printable receipt for an order.

    This docstring is deliberately long so we can check that long function
    chunks are no longer cut off. The receipt lists every line item with its
    quantity and price, applies the discount code if it matches
    DISCOUNT_CODE, removes the loyalty reward when the customer has at least
    LOYALTY_THRESHOLD points, and adds tax at TAX_RATE. If the order has more
    than MAX_ITEMS_PER_ORDER items it is rejected with a ValueError. The
    final line of the receipt always says END-OF-RECEIPT-MARKER-91.
    """
    lines = []
    count = 0
    subtotal = 0.0
    for item, qty in order.items():
        price = PRICES.get(item)
        if price is None:
            lines.append(f"{item}: not on the menu")
            continue
        count += qty
        line_total = price * qty
        subtotal += line_total
        lines.append(f"{item} x{qty} @ {price:.2f} = {line_total:.2f}")
    if count > MAX_ITEMS_PER_ORDER:
        raise ValueError(f"Too many items: {count} > {MAX_ITEMS_PER_ORDER}")
    discount_amount_take2 = 0.0
    if discount_code and discount_code == DISCOUNT_CODE:
        discount = subtotal * DISCOUNT_PERCENT / 100
        lines.append(f"Discount {DISCOUNT_CODE}: -{discount:.2f}")
    reward = 0.0
    if loyalty_points >= LOYALTY_THRESHOLD:
        reward = min(PRICES["croissant"], subtotal - discount)
        lines.append(f"Loyalty reward: -{reward:.2f}")
    taxed = (subtotal - discount - reward) * (1 + TAX_RATE)
    lines.append(f"Customer: {customer_name}")
    lines.append(f"Subtotal: {subtotal:.2f}")
    lines.append(f"Tax: {TAX_RATE * 100:.1f}%")
    lines.append(f"Total: {taxed:.2f}")
    lines.append("END-OF-RECEIPT-MARKER-91")
    return "\n".join(lines)


# Values at the BOTTOM of the file
DISCOUNT_CODE = "FLOUR-7Q2X"
DISCOUNT_PERCENT = 15
MAX_ITEMS_PER_ORDER = 24
LOYALTY_THRESHOLD = 120
TAX_RATE = 0.0825
