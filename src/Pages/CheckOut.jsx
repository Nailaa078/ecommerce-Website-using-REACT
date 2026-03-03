import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../Redux/CartSlice";
import "./Checkout.css";
import { useState } from "react";

function Checkout() {
  //redux use
  const { items } = useSelector((state) => state.cart);
  const subtotal = items.reduce(
    (total, item) => total + parseFloat(item.price.replace("$", "")) * item.quantity, 0);

  //pop up for stipe and inside data
  const [ShowStripePop, setShowStripePop] = useState(false);
  const [PaymentSucces, setPaymentSucces] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [paymentError, setPaymentError] = useState("");

  //popUp close function
  const closePopup = () => {
    setShowStripePop(false);
    setCardNumber("");
    setExpiry("");
    setCvc("");
  }

  // cart clearing
  const dispatch = useDispatch();
  return (
    <div className="checkout-page">
      {/* Left side product info */}
      <div className="checkout-products">
        <h2>Your Order</h2>
        {items.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          items.map((item) => (
            <div key={item.id} className="checkout-item">
              <img src={item.image} alt={item.title} />
              <div>
                <h4>{item.title}</h4>
                <p>Quantity: {item.quantity}</p>
                <p>Total: $ {(
                  parseFloat(item.price.replace("$", "")) * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      {/*Right side Payment with stripe */}
      <div className="checkout-payment">
        <h2>Payment</h2>
        <p>Subtotal: ${subtotal.toFixed(2)}</p>
        <button className="stripe-btn"
          onClick={() => setShowStripePop(true)}>
          Pay with Stripe
        </button>
      </div>

      {/* stripe handling and popup */}
      {ShowStripePop && (
        <div className="stripe-overlay">
          <div className="stripe-popup">
            <h2>Stripe Payment</h2>
            <p>Amount: ${subtotal.toFixed(2)}</p>

            <input type="text" placeholder="Card Number" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} required />
            <input type="text" placeholder="MM/YY" value={expiry} onChange={(e) => setExpiry(e.target.value)} required />
            <input type="text" placeholder="CVC" value={cvc} onChange={(e) => setCvc(e.target.value)} required />

            {/* error for empty input */}
            {paymentError && <p className="error-message">{paymentError}</p>}

            {/* payment btn */}
            <button className="pay-btn" onClick={() => {
              if (!cardNumber || !expiry || !cvc) {
                setPaymentError("Please enter all required data");
                setPaymentSucces(false)
              }
              else {
                setPaymentSucces(true);
                setPaymentError("");
                closePopup();
                dispatch(clearCart()); // clear data from cart
              }
            }}
            > Pay Now </button>

            <button className="cancel-btn" onClick={closePopup} >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* sucessfull msg */}
      {PaymentSucces && (
        <div className="success-message">
          Payment Successful! Thank you for your order.
        </div>
      )}
    </div>
  );
}

export default Checkout;