import { Link } from "react-router-dom";

function Wishlist({
  wishlist,
  addToCart,
  removeFromWishlist
}) {

  return (

    <div className="wishlist-page">

      <h1>
        ❤️ My Wishlist
      </h1>

      {wishlist.length === 0 ? (

        <div className="empty-cart">

          <h2>
            Wishlist is empty
          </h2>

          <Link to="/">
            <button>
              Browse Food
            </button>
          </Link>

        </div>

      ) : (

        <div className="food-container">

          {wishlist.map((food) => (

            <div
              className="food-card"
              key={food.id}
            >

              {/* FOOD IMAGE */}

              <div className="food-image">

                <img
                  src={food.image}
                  alt={food.name}
                />

              </div>


              {/* FOOD NAME */}

              <h2>
                {food.name}
              </h2>


              {/* CATEGORY */}

              <p>
                {food.category}
              </p>


              {/* PRICE */}

              <h3>
                ₹{food.price}
              </h3>


              {/* ADD TO CART */}

              <button
                onClick={() => addToCart(food)}
              >
                🛒 Add to Cart
              </button>


              {/* REMOVE */}

              <button
                className="remove-button"
                onClick={() =>
                  removeFromWishlist(food.id)
                }
              >
                ❌ Remove
              </button>

            </div>

          ))}

        </div>

      )}

    </div>

  );
}

export default Wishlist;