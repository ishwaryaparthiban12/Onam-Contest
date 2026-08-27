function FoodCard({
  food,
  addToCart,
  addToWishlist
}) {

  return (

    <div className="food-card">
        <div className="food-image">
  <img
    src={food.image}
    alt={food.name}
  />
</div>

     

      <h2>
        {food.name}
      </h2>

      <p>
        {food.category}
      </p>

      <h3>
        ₹{food.price}
      </h3>


      <button
        onClick={() =>
          addToCart(food)
        }
      >
        🛒 Add to Cart
      </button>


      <button
        className="wishlist-button"
        onClick={() =>
          addToWishlist(food)
        }
      >
        ❤️
      </button>

    </div>

  );

}

export default FoodCard;