import { configureStore, createSlice } from "@reduxjs/toolkit";

const auth = createSlice({
  name: "auth",
  initialState: { token: null },
  reducers: {
    loggedIn: (s, { payload }) => { s.token = payload; },
    loggedOut: (s) => { s.token = null; },
  },
});
const cart = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    add: (items, { payload }) => {
      const item = items.find((i) => i.id === payload.id);
      if (item) item.quantity += 1;
      else items.push({ ...payload, quantity: 1 });
    },
    remove: (items, { payload }) => items.filter((i) => i.id !== payload),
    clear: () => [],
  },
});
const orders = createSlice({
  name: "orders",
  initialState: [],
  reducers: { placed: (list, { payload }) => { list.push(payload); } },
});

export const { loggedIn, loggedOut } = auth.actions;
export const { add, remove, clear } = cart.actions;
export const { placed } = orders.actions;
export const store = configureStore({
  reducer: { auth: auth.reducer, cart: cart.reducer, orders: orders.reducer },
});
