function validateCredentials(users, username, password) {
    const user = String(username ?? '').trim();
    const pass = String(password ?? '').trim();
    if (!user || !pass) return false;
    return users.some(u => u.username === user && u.password === pass);
}

function isLoggedIn(storedUser, storedPass) {
    return storedUser !== null && storedUser !== undefined && storedUser !== ''
        && storedPass !== null && storedPass !== undefined && storedPass !== '';
}

function toggleTheme(currentTheme) {
    return currentTheme === 'dark' ? 'light' : 'dark';
}

function removeLeaderboardEntry(entries, id) {
    return entries.filter(e => e.id !== Number(id));
}

function sortByOrders(entries, asc = true) {
    return [...entries].sort((a, b) => asc ? a.total_amount_of_orders - b.total_amount_of_orders : b.total_amount_of_orders - a.total_amount_of_orders);
}

function addToCart(cart, item, quantity = 1) {
    if (!Number.isInteger(quantity) || quantity <= 0) {
        throw new Error('Quantity must be a positive whole number');
    }
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
        return cart.map(i => i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i);
    }
    return [...cart, { ...item, quantity }];
}

function removeFromCart(cart, itemId) {
    return cart.filter(i => i.id !== itemId);
}

export const api = {
    validateCredentials,
    isLoggedIn,
    toggleTheme,
    removeLeaderboardEntry,
    sortByOrders,
    addToCart,
    removeFromCart
}
