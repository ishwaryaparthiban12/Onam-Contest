import {
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";


function Checkout({
  cart,
  setCart,
  orders,
  setOrders
}) {

  const navigate =
    useNavigate();


  const [name, setName] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [address, setAddress] =
    useState("");

  const [payment, setPayment] =
    useState("UPI");


  const subtotal =
    cart.reduce(
      (total, item) =>
        total +
        item.price *
        item.quantity,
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


  const grandTotal =
    subtotal -
    discount +
    delivery;


  const placeOrder = (e) => {

    e.preventDefault();


    if (
      name === "" ||
      phone === "" ||
      address === ""
    ) {

      alert(
        "Please fill all details"
      );

      return;

    }


    const newOrder = {

      id:
        "ONAM" +
        Date.now(),

      name: name,

      phone: phone,

      address: address,

      payment: payment,

      items: cart,

      total: grandTotal,

      date:
        new Date().toLocaleString()

    };


    setOrders([
      ...orders,
      newOrder
    ]);


    setCart([]);


    alert(
      "🎉 Order Placed Successfully!"
    );


    navigate("/orders");

  };


  return (

    <div className="checkout-page">

      <h1>
        📝 Customer Checkout
      </h1>


      <form
        onSubmit={placeOrder}
        className="checkout-form"
      >

        <label>
          Customer Name
        </label>

        <input
          type="text"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          placeholder="Enter your name"
        />


        <label>
          Phone Number
        </label>

        <input
          type="tel"
          value={phone}
          onChange={(e) =>
            setPhone(e.target.value)
          }
          placeholder="Enter phone number"
        />


        <label>
          Delivery Address
        </label>

        <textarea
          value={address}
          onChange={(e) =>
            setAddress(e.target.value)
          }
          placeholder="Enter delivery address"
        />


        <h3>
          💳 Payment Method
        </h3>


        <label className="payment-option">

          <input
            type="radio"
            value="UPI"
            checked={
              payment === "UPI"
            }
            onChange={(e) =>
              setPayment(
                e.target.value
              )
            }
          />

          📱 UPI

        </label>


        <label className="payment-option">

          <input
            type="radio"
            value="Card"
            checked={
              payment === "Card"
            }
            onChange={(e) =>
              setPayment(
                e.target.value
              )
            }
          />

          💳 Card

        </label>


        <label className="payment-option">

          <input
            type="radio"
            value="Cash on Delivery"
            checked={
              payment ===
              "Cash on Delivery"
            }
            onChange={(e) =>
              setPayment(
                e.target.value
              )
            }
          />

          💵 Cash on Delivery

        </label>


        <div className="checkout-total">

          <h2>
            Total: ₹
            {grandTotal.toFixed(0)}
          </h2>

        </div>


        <button
          type="submit"
          className="place-order"
        >
          🎉 Place Order
        </button>

      </form>

    </div>

  );

}

export default Checkout;