import { useDispatch } from "react-redux";   //
import { addToCart } from "../Redux/CartSlice";   //
import { useState } from "react";  //
import { useNavigate } from "react-router-dom"; // for navigation
import "./ProductCart.css";

function ProductCard({
  id,    //
  image,
  format,
  badge,
  title,
  artist,
  priceDisplay,
  buttons,
}) {

  //my updation
  const dispatch = useDispatch();
  const [showPopup, setShowPopup] = useState(false);

  const navigate = useNavigate();

  const handleBuy = () => {
    dispatch(
      addToCart({
        id,
        image,
        title,
        price: priceDisplay,
      })
    );

    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
    }, [1000000]);
  };

  const SecondaryIcon = buttons.secondary.icon;

  return (
    <>
      <div className="card-body">
        <div className="product-card">
          <div className="image-wrapper">
            <img src={image} alt={title} />
          </div>

          <div className="badge-container">
            <span className="badge dark">{format}</span>
            <span className="badge yellow">{badge}</span>
          </div>

          <h3 className="title">{title}</h3>
          <p className="artist">{artist}</p>
          <p className="price">{priceDisplay}</p>

          <div className="btn-container">
            <button className="buy-btn" onClick={handleBuy}>
              {buttons.primary}
            </button>

            <button className="save-btn">
              <SecondaryIcon size={16} />
              {buttons.secondary.text}
            </button>
          </div>
        </div>
      </div>
      {/* pop up */}
      {showPopup && (
        <div className="overlay">
          <div className="popup">
            <p>{title}Matter of Time has been added to you cart!</p>
            <div className="popBtnDiv">
              <button onClick={() => setShowPopup(false)} className="popupBtn1">
                Proceed Shopping
              </button>
              <button
                onClick={() => {
                  setShowPopup(false); // close popup
                  navigate("/cart");   // go to /cart page
                }}
                className="popupBtn2"
              >
                Go To Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ProductCard;
