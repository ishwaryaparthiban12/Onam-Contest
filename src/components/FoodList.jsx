import FoodCard from "./FoodCard";


function FoodList({
  foods,
  addToCart,
  addToWishlist
}) {

  return (

    <div className="food-container">

      {foods.map((food) => (

        <FoodCard
          key={food.id}
          food={food}
          addToCart={addToCart}
          addToWishlist={addToWishlist}
        />

      ))}

    </div>

  );

}

export default FoodList;