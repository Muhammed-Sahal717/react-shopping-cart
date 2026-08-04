import { FiX, FiShoppingCart, FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";

export function Cart({ isCartOpen, setIsCartOpen, cartItems, dispatch }) {
  if (!isCartOpen) return null;

  // Calculate total items count in cart
  const totalItemsCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate total cart price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
      <div
        className="cart-drawer"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside drawer
      >
        {/* Cart Drawer Header */}
        <div className="cart-header">
          <div className="cart-header-title">
            <h2>Shopping Cart</h2>
            <span className="cart-header-badge">{totalItemsCount} items</span>
          </div>
          <button
            className="cart-close-btn"
            onClick={() => setIsCartOpen(false)}
            title="Close Cart"
          >
            <FiX />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="cart-body">
          {cartItems.length === 0 ? (
            <div className="empty-cart-state">
              <span className="empty-cart-icon">
                <FiShoppingCart />
              </span>
              <h3>Your cart is empty</h3>
              <p>Add some products to your cart to see them here.</p>
              <button
                className="continue-shopping-btn"
                onClick={() => setIsCartOpen(false)}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-image"
                  />
                  <div className="cart-item-details">
                    <h4 className="cart-item-name">{item.name}</h4>
                    <p className="cart-item-price">₹{item.price.toLocaleString("en-IN")}</p>

                    <div className="cart-item-controls">
                      {/* Quantity Modifier */}
                      <div className="quantity-controls">
                        <button
                          className="qty-btn"
                          onClick={() =>
                            dispatch({
                              type: "DECREASE_QUANTITY",
                              payload: item.id,
                            })
                          }
                          title="Decrease quantity"
                        >
                          <FiMinus />
                        </button>
                        <span className="qty-value">{item.quantity}</span>
                        <button
                          className="qty-btn"
                          onClick={() =>
                            dispatch({
                              type: "INCREASE_QUANTITY",
                              payload: item.id,
                            })
                          }
                          title="Increase quantity"
                        >
                          <FiPlus />
                        </button>
                      </div>

                      {/* Item Subtotal */}
                      <span className="cart-item-subtotal">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </span>

                      {/* Remove Button */}
                      <button
                        className="remove-item-btn"
                        onClick={() =>
                          dispatch({
                            type: "REMOVE_FROM_CART",
                            payload: item.id,
                          })
                        }
                        title="Remove item"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cart Drawer Footer */}
        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-summary-row">
              <span>Total Items:</span>
              <strong>{totalItemsCount}</strong>
            </div>

            <div className="cart-summary-row total-row">
              <span>Total Price:</span>
              <strong className="cart-total-price">
                ₹{totalPrice.toLocaleString("en-IN")}
              </strong>
            </div>

            <div className="cart-footer-actions">
              <button
                className="clear-cart-btn"
                onClick={() => dispatch({ type: "CLEAR_CART" })}
              >
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
