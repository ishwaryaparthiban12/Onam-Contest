function Orders({ orders}) {

  return (

    <div className="orders-page">

      <h1>
        📜 Order History
      </h1>


      {orders.length === 0 ? (

        <div className="empty-cart">

          <h2>
            No orders yet
          </h2>

          <p>
            Your completed orders
            will appear here.
          </p>

        </div>

      ) : (

        orders.map((order) => (

          <div
            className="order-card"
            key={order.id}
          >

            {/* ORDER CONFIRMED */}

            <h2>
              🎉 Order Confirmed
            </h2>


            {/* ORDER DETAILS */}

            <p>
              <b>Order ID:</b>{" "}
              {order.id}
            </p>

            <p>
              <b>Date:</b>{" "}
              {order.date}
            </p>

            <p>
              <b>Name:</b>{" "}
              {order.name}
            </p>

            <p>
              <b>Payment:</b>{" "}
              {order.payment}
            </p>

            <p>
              <b>Address:</b>{" "}
              {order.address}
            </p>


            {/* ITEMS */}

            <h3>
              🛒 Items
            </h3>


            <div className="order-items">

              {order.items.map((item) => (

                <div
                  className="order-item"
                  key={item.id}
                >

                  {/* FOOD IMAGE */}

                  <img
                    src={item.image}
                    alt={item.name}
                    className="order-image"
                  />


                  {/* FOOD DETAILS */}

                  <div className="order-item-details">

                    <h4>
                      {item.name}
                    </h4>

                    <p>
                      Quantity: {item.quantity}
                    </p>

                    <p>
                      Price: ₹{item.price}
                    </p>

                  </div>

                </div>

              ))}

            </div>


            <hr />


            {/* TOTAL */}

            <h2>
              Total: ₹
              {order.total.toFixed(0)}
            </h2>

          </div>

        ))

      )}

    </div>

  );

}

export default Orders;