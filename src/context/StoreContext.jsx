import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { products } from '../data/products';

const StoreContext = createContext(null);

const STORAGE_KEY = 'luxe-store-state';

const initialState = { cart: [], wishlist: [] };

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;
    const parsed = JSON.parse(raw);
    return {
      cart: Array.isArray(parsed.cart) ? parsed.cart : [],
      wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
    };
  } catch {
    return initialState;
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.cart.find((item) => item.id === action.id);
      const quantity = action.quantity ?? 1;
      return {
        ...state,
        cart: existing
          ? state.cart.map((item) =>
              item.id === action.id
                ? { ...item, quantity: item.quantity + quantity }
                : item,
            )
          : [...state.cart, { id: action.id, quantity }],
      };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter((item) => item.id !== action.id) };
    case 'SET_QUANTITY': {
      if (action.quantity < 1) {
        return { ...state, cart: state.cart.filter((item) => item.id !== action.id) };
      }
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.id ? { ...item, quantity: action.quantity } : item,
        ),
      };
    }
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'TOGGLE_WISHLIST':
      return {
        ...state,
        wishlist: state.wishlist.includes(action.id)
          ? state.wishlist.filter((id) => id !== action.id)
          : [...state.wishlist, action.id],
      };
    case 'REMOVE_FROM_WISHLIST':
      return { ...state, wishlist: state.wishlist.filter((id) => id !== action.id) };
    default:
      return state;
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value = useMemo(() => {
    const cartItems = state.cart
      .map((item) => {
        const product = products.find((p) => p.id === item.id);
        return product ? { ...product, quantity: item.quantity } : null;
      })
      .filter(Boolean);

    const wishlistItems = state.wishlist
      .map((id) => products.find((p) => p.id === id))
      .filter(Boolean);

    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const savings = cartItems.reduce(
      (sum, item) => sum + (item.originalPrice - item.price) * item.quantity,
      0,
    );
    const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 79;

    return {
      cartItems,
      wishlistItems,
      cartCount: cartItems.reduce((sum, item) => sum + item.quantity, 0),
      subtotal,
      savings,
      shipping,
      total: subtotal + shipping,
      isInCart: (id) => state.cart.some((item) => item.id === id),
      isWishlisted: (id) => state.wishlist.includes(id),
      addToCart: (id, quantity) => dispatch({ type: 'ADD_TO_CART', id, quantity }),
      removeFromCart: (id) => dispatch({ type: 'REMOVE_FROM_CART', id }),
      setQuantity: (id, quantity) => dispatch({ type: 'SET_QUANTITY', id, quantity }),
      clearCart: () => dispatch({ type: 'CLEAR_CART' }),
      toggleWishlist: (id) => dispatch({ type: 'TOGGLE_WISHLIST', id }),
      removeFromWishlist: (id) => dispatch({ type: 'REMOVE_FROM_WISHLIST', id }),
    };
  }, [state]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
}
