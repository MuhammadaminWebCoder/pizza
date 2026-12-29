import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ProductType } from '@/types/ProductType';

export interface OrderItem extends ProductType {
  quantity: number;
  sizeId: number;
  typeId: number;
}

interface OrderState {
  items: OrderItem[];
  totalPrice: number;
  totalItems: number;
}

const initialState: OrderState = {
  items: [],
  totalPrice: 0,
  totalItems: 0,
};

const calculateTotals = (items: OrderItem[]) => {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  return { totalItems, totalPrice };
};

export const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<OrderItem>) => {
      const newItem = action.payload;
      const existingItemIndex = state.items.findIndex(
        (item) =>
          item.id === newItem.id &&
          item.sizeId === newItem.sizeId &&
          item.typeId === newItem.typeId
      );

      if (existingItemIndex !== -1) {
        // Update existing item quantity
        state.items[existingItemIndex].quantity = newItem.quantity;
      } else {
        // Add new item
        state.items.push(newItem);
      }

      // Recalculate totals
      const totals = calculateTotals(state.items);
      state.totalItems = totals.totalItems;
      state.totalPrice = totals.totalPrice;
    },

    removeItem: (state, action: PayloadAction<{ id: string; sizeId: number; typeId: number }>) => {
      const { id, sizeId, typeId } = action.payload;
      state.items = state.items.filter(
        (item) => !(item.id === id && item.sizeId === sizeId && item.typeId === typeId)
      );

      // Recalculate totals
      const totals = calculateTotals(state.items);
      state.totalItems = totals.totalItems;
      state.totalPrice = totals.totalPrice;
    },

    updateItemQuantity: (
      state,
      action: PayloadAction<{ id: string; sizeId: number; typeId: number; quantity: number }>
    ) => {
      const { id, sizeId, typeId, quantity } = action.payload;
      const itemIndex = state.items.findIndex(
        (item) => item.id === id && item.sizeId === sizeId && item.typeId === typeId
      );

      if (itemIndex !== -1) {
        if (quantity <= 0) {
          // Remove item if quantity is 0 or less
          state.items.splice(itemIndex, 1);
        } else {
          // Update quantity
          state.items[itemIndex].quantity = quantity;
        }

        // Recalculate totals
        const totals = calculateTotals(state.items);
        state.totalItems = totals.totalItems;
        state.totalPrice = totals.totalPrice;
      }
    },

    clearOrder: (state) => {
      state.items = [];
      state.totalPrice = 0;
      state.totalItems = 0;
    },

    incrementItem: (state, action: PayloadAction<{ id: string; sizeId: number; typeId: number }>) => {
      const { id, sizeId, typeId } = action.payload;
      const itemIndex = state.items.findIndex(
        (item) => item.id === id && item.sizeId === sizeId && item.typeId === typeId
      );

      if (itemIndex !== -1) {
        state.items[itemIndex].quantity += 1;

        // Recalculate totals
        const totals = calculateTotals(state.items);
        state.totalItems = totals.totalItems;
        state.totalPrice = totals.totalPrice;
      }
    },

    decrementItem: (state, action: PayloadAction<{ id: string; sizeId: number; typeId: number }>) => {
      const { id, sizeId, typeId } = action.payload;
      const itemIndex = state.items.findIndex(
        (item) => item.id === id && item.sizeId === sizeId && item.typeId === typeId
      );

      if (itemIndex !== -1) {
        if (state.items[itemIndex].quantity > 1) {
          state.items[itemIndex].quantity -= 1;
        } else {
          // Remove item if quantity becomes 0
          state.items.splice(itemIndex, 1);
        }

        // Recalculate totals
        const totals = calculateTotals(state.items);
        state.totalItems = totals.totalItems;
        state.totalPrice = totals.totalPrice;
      }
    },
  },
});

export const {
  addItem,
  removeItem,
  updateItemQuantity,
  clearOrder,
  incrementItem,
  decrementItem,
} = orderSlice.actions;

export default orderSlice.reducer;
