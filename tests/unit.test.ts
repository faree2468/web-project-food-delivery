import {describe, it, expect} from "vitest";
import { api } from "../js/logic";

const users = [
    { username: 'leon', password: 'pass123' },
    { username: 'grace', password: 'secret' }
];

const leaderboard = [
    { id: 0, name: 'Leon', member_since: '2023-01-10', total_amount_of_orders: 25 },
    { id: 1, name: 'Grace', member_since: '2022-05-03', total_amount_of_orders: 40 },
    { id: 2, name: 'Chris', member_since: '2024-02-20', total_amount_of_orders: 12 }
];

describe("Login validation", () => {
    it("valid credentials and whitespace that needs to be ignored", () => {
        expect(api.validateCredentials(users, "  leon  ", " pass123")).toBe(true);
    })
    it("invalid password is rejected, along with unknown user and empty input", () => {
        expect(api.validateCredentials(users, "grace", "wrong")).toBe(false);
        expect(api.validateCredentials(users, "nobody", "wrong")).toBe(false);
        expect(api.validateCredentials(users, "", "")).toBe(false);
    })
    it("null values in username and/or password are not logged in, only valid credentials are", ()=>{
        expect(api.isLoggedIn(null, null)).toBe(false);
        expect(api.isLoggedIn(null, "secret")).toBe(false);
        expect(api.isLoggedIn("grace", "secret")).toBe(true);
    })
})

describe("Theme", () => {
    it("toggles between light and dark", () => {
        expect(api.toggleTheme("light")).toBe("dark");
        expect(api.toggleTheme("dark")).toBe("light");
    })
})

describe("Leaderboard", () => {
    it("removes from leaderboard based on id", () => {
        const expected = leaderboard.filter(e => e.id !== Number("2"));
        expect(api.removeLeaderboardEntry(leaderboard, "2")).toEqual(expected);
    })
    it("invalid id should not remove anything", () => {
        expect(api.removeLeaderboardEntry(leaderboard, "7")).toEqual(leaderboard);
    })
    it("sorts from lowest to highest based on total amount of orders", () => {
        const leaderboard2 = leaderboard;
        leaderboard2.sort((a, b) => a.total_amount_of_orders - b.total_amount_of_orders);
        expect(api.sortByOrders(leaderboard)).toEqual(leaderboard2);
    })
    it("sorts from highest to lowest based on total amount of orders", () => {
        const leaderboard2 = leaderboard;
        leaderboard2.sort((a, b) => b.total_amount_of_orders - a.total_amount_of_orders);
        expect(api.sortByOrders(leaderboard, false)).toEqual(leaderboard2);
    })
})

describe("Cart", () => {
    it("adds an item to the cart", () => {
        const item = {id: 'gh1', name: 'Green Herb', price: 1};
        let cart = api.addToCart([], item);
        expect(cart).toHaveLength(1);
        expect(cart[0].quantity).toBe(1);
    })
    it("adds an existing item to the cart", () => {
        const item = {id: 'gh1', name: 'Green Herb', price: 1};
        let cart = api.addToCart([], item);
        cart = api.addToCart(cart, item);
        expect(cart).toHaveLength(1);
        expect(cart[0].quantity).toBe(2);
    })
    it("throws an error for invalid quantity", () => {
        const item = {id: 'gh1', name: 'Green Herb', price: 1};
        expect(()=>api.addToCart([], item, 0)).toThrow();
    })
    it("removes an item from the cart", () => {
        const item = {id: 'gh1', name: 'Green Herb', price: 1};
        let cart = api.addToCart([], item);
        cart = api.removeFromCart(cart, "gh1");
        expect(cart).toHaveLength(0);
    })
    it("invalid id should not remove anything", () => {
        const item = {id: 'gh1', name: 'Green Herb', price: 1};
        let cart = api.addToCart([], item);
        cart = api.removeFromCart(cart, "gh3");
        expect(cart).toHaveLength(1);
    })

})