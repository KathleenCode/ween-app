// 👼 Example: Clean Code (No Hauntings)

function calculateTotal(items) {
    return items.reduce((sum, item) => sum + item.price, 0);
}

function formatCurrency(amount) {
    return `$${amount.toFixed(2)}`;
}

function processOrder(order) {
    const total = calculateTotal(order.items);
    const formatted = formatCurrency(total);
    
    return {
        orderId: order.id,
        total: formatted,
        itemCount: order.items.length
    };
}

export { calculateTotal, formatCurrency, processOrder };
