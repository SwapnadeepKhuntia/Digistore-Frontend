import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('user')) || null,
  token: localStorage.getItem('token') || null,

  setUser: (user) => {
    set({ user });
    if (user) localStorage.setItem('user', JSON.stringify(user));
  },

  setToken: (token) => {
    set({ token });
    if (token) localStorage.setItem('token', token);
  },

  logout: () => {
    set({ user: null, token: null });
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  },

  isAuthenticated: () => {
    const state = useAuthStore.getState();
    return state.token !== null;
  },

  isAdmin: () => {
    const state = useAuthStore.getState();
    return state.user?.role === 'admin';
  },
}));

export const useCartStore = create((set) => ({
  cart: JSON.parse(localStorage.getItem('cart')) || { items: [], totalPrice: 0 },

  setCart: (cart) => {
    set({ cart });
    localStorage.setItem('cart', JSON.stringify(cart));
  },

  addToCart: (product) => {
    set((state) => {
      const existingItem = state.cart.items.find(
        (item) => item.productId === product._id
      );
      let updatedItems;

      if (existingItem) {
        updatedItems = state.cart.items.map((item) =>
          item.productId === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        updatedItems = [
          ...state.cart.items,
          { productId: product._id, quantity: 1, price: product.price, ...product },
        ];
      }

      const totalPrice = updatedItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      );

      const newCart = { items: updatedItems, totalPrice };
      localStorage.setItem('cart', JSON.stringify(newCart));
      return { cart: newCart };
    });
  },

  removeFromCart: (productId) => {
    set((state) => {
      const updatedItems = state.cart.items.filter(
        (item) => item.productId !== productId
      );
      const totalPrice = updatedItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      );

      const newCart = { items: updatedItems, totalPrice };
      localStorage.setItem('cart', JSON.stringify(newCart));
      return { cart: newCart };
    });
  },

  updateQuantity: (productId, quantity) => {
    set((state) => {
      if (quantity <= 0) {
        const updatedItems = state.cart.items.filter(
          (item) => item.productId !== productId
        );
        const totalPrice = updatedItems.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );
        const newCart = { items: updatedItems, totalPrice };
        localStorage.setItem('cart', JSON.stringify(newCart));
        return { cart: newCart };
      }

      const updatedItems = state.cart.items.map((item) =>
        item.productId === productId
          ? { ...item, quantity }
          : item
      );

      const totalPrice = updatedItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      );

      const newCart = { items: updatedItems, totalPrice };
      localStorage.setItem('cart', JSON.stringify(newCart));
      return { cart: newCart };
    });
  },

  clearCart: () => {
    set({ cart: { items: [], totalPrice: 0 } });
    localStorage.removeItem('cart');
  },
}));
