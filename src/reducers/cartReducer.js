// Initial state for the cart
export const initialCartState = [];

// Cart reducer handling all cart operations
export function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const product = action.payload;
      const existingItem = state.find((item) => item.id === product.id);

      if (existingItem) {
        // If product already in cart, increase its quantity
        return state.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      // Otherwise, add product with quantity 1
      return [...state, { ...product, quantity: 1 }];
    }

    case "REMOVE_FROM_CART": {
      const productId = action.payload;
      return state.filter((item) => item.id !== productId);
    }

    case "INCREASE_QUANTITY": {
      const productId = action.payload;
      return state.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    case "DECREASE_QUANTITY": {
      const productId = action.payload;
      return state
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0); // If quantity drops below 1, remove item
    }

    case "CLEAR_CART": {
      return [];
    }

    default:
      return state;
  }
}
