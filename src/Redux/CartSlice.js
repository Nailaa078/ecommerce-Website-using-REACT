import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;

      const existing = state.items.find(
        (i) => i.id === item.id
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...item, quantity: 1 });
      }
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    // increase quantity
    increaseQuantity: (state, action) => {
      const existing = state.items.find(
        (item) => item.id === action.payload
      );

      if (existing) {
        existing.quantity += 1;
      }
    },
    //  Decrease Quantity 
    decreaseQuantity: (state, action) => {
      const existing = state.items.find(
        (item) => item.id === action.payload
      );

      if (existing && existing.quantity > 1) {
        existing.quantity -= 1;
      }
    },
    //clear cart
    clearCart: (state) => { state.items = []; 

    },
  },
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart} = cartSlice.actions;
export default cartSlice.reducer;
