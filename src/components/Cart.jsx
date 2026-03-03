import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {removeFromCart, increaseQuantity, decreaseQuantity, } from "../Redux/CartSlice";
import { Link } from "react-router-dom";
import "./Cart.css";

function Cart() {
  //useSelector
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const subtotal = items.reduce(
    (total, item) =>
      total +
      parseFloat(item.price.replace("$", "")) *
        item.quantity,
    0
  );

  // navigate part
  const navigate = useNavigate();

  return (
    <div className="cart-page">
      <div className="cart-banner">
        <h1>Cart</h1>
        <p>
          <Link to="/" className="link">
            Home
          </Link>{" "}
          &gt; Cart
        </p>
      </div>

      <div className="cart-Container">
        <div className="cart-container">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Remove</th>
              </tr>
            </thead>

            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td
                    colSpan="4"
                    className="empty-text"
                  >
                    No items in cart...
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item.id}>
                    <td className="product-cell">
                      <img
                        src={item.image}
                        alt={item.title}
                      />
                      <span>{item.title}</span>
                    </td>

                    <td className="quantity-cell">
                      <div className="quantity-box">
                        <button
                          disabled={
                            item.quantity === 1
                          }
                          onClick={() =>
                            dispatch(
                              decreaseQuantity(
                                item.id
                              )
                            )
                          }
                        >
                          -
                        </button>

                        <span>
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            dispatch(
                              increaseQuantity(
                                item.id
                              )
                            )
                          }
                        >
                          +
                        </button>
                      </div>
                    </td>

                    <td>
                      $
                      {(
                        parseFloat(
                          item.price.replace(
                            "$",
                            ""
                          )
                        ) *
                        item.quantity
                      ).toFixed(2)}
                    </td>

                    <td>
                      <button
                        className="remove-btn"
                        onClick={() =>
                          dispatch(
                            removeFromCart(
                              item.id
                            )
                          )
                        }
                      >
                        X
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="cart-summary">
          <p>
            Subtotal: $
            {subtotal.toFixed(2)}
          </p>

          <p className="total">
            Grand Total: $
            {subtotal.toFixed(2)}
          </p>

          <button className="checkout-btn" onClick={()=> {
            if (items.length > 0) {
              navigate("/CheckOut")           // my mistake i give path instead of page 
            }
          }}>
            Proceed to Checkout
          </button>

          <p className="checkout-warning">
            Add items in cart to proceed
            to checkout.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Cart;
