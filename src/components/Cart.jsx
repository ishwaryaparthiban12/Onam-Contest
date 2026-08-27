import {
  useState
} from "react";

import {
  Link
} from "react-router-dom";


function Cart({
  cart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
}) {

  const [coupon, setCoupon] =
    useState("");

  const [couponDiscount, setCouponDiscount] =
    useState(0);


  const subtotal =
    cart.reduce(
      (total, item) =>
        total +
        item.price * item.quantity,
      0
    );


  const discount =
    subtotal >= 500
      ? subtotal * 0.10
      : 0;


  const delivery =
    subtotal >= 500
      ? 0
      : subtotal === 0
      ? 0
      : 40;


  const applyCoupon = () => {

    if (
      coupon.toUpperCase() ===
      "ONAM10"
    ) {

      setCouponDiscount(
        subtotal * 0.10
      );

      alert(
        "🎉 Coupon Applied!"
      );

    } else {

      setCouponDiscount(0);

      alert(
        "❌ Invalid Coupon"
      );

    }

  };


  const grandTotal =
    subtotal -
    discount -
    couponDiscount +
    delivery;


  return (

    <div className="cart-page">

      <h1>
        🛒 Your Cart
      </h1>


      {cart.length === 0 ? (

        <div className="empty-cart">

          <h2>
            Your cart is empty 😔
          </h2>

          <Link to="/">
            <button>
              Continue Shopping
            </button>
          </Link>

        </div>

      ) : (

        <>

          {cart.map((item) => (

            <div
              className="cart-item"
              key={item.id}
            >

              {/* FOOD IMAGE */}

              <img
                src={item.image}
                alt={item.name}
                className="cart-image"
              />


              {/* FOOD NAME */}

              <h3>
                {item.name}
              </h3>


              {/* PRICE */}

              <p>
                ₹{item.price}
              </p>


              {/* DECREASE */}

              <button
                onClick={() =>
                  decreaseQuantity(
                    item.id
                  )
                }
              >
                -
              </button>


              {/* QUANTITY */}

              <span>
                {item.quantity}
              </span>


              {/* INCREASE */}

              <button
                onClick={() =>
                  increaseQuantity(
                    item.id
                  )
                }
              >
                +
              </button>


              {/* REMOVE */}

              <button
                className="remove-button"
                onClick={() =>
                  removeFromCart(
                    item.id
                  )
                }
              >
                🗑️
              </button>

            </div>

          ))}


          {/* BILL */}

          <div className="bill">

            <h2>
              Bill Summary
            </h2>


            <p>
              Subtotal:
              ₹{subtotal.toFixed(0)}
            </p>


            <p>
              Discount:
              ₹{discount.toFixed(0)}
            </p>


            <p>
              Coupon Discount:
              ₹{couponDiscount.toFixed(0)}
            </p>


            <p>
              Delivery:
              {delivery === 0
                ? " FREE"
                : ` ₹${delivery}`}
            </p>


            <hr />


            <h2>
              Grand Total:
              ₹{grandTotal.toFixed(0)}
            </h2>


            {/* COUPON */}

            <div className="coupon">

              <input
                type="text"
                placeholder="Coupon: ONAM10"
                value={coupon}
                onChange={(e) =>
                  setCoupon(
                    e.target.value
                  )
                }
              />

              <button
                onClick={applyCoupon}
              >
                🎟️ Apply
              </button>

            </div>


            <p className="offer">
              🎁 10% discount above ₹500
            </p>


            <p className="offer">
              🚚 FREE delivery above ₹500
            </p>


            <Link to="/checkout">

              <button
                className="checkout-button"
              >
                📝 Proceed to Checkout
              </button>

            </Link>

          </div>

        </>

      )}

    </div>

  );

}

export default Cart;