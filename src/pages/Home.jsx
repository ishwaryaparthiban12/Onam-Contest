import { useEffect, useState } from "react";

import foodData from "../data/food.json";

import FoodList from "../components/FoodList";


function Home({
  addToCart,
  addToWishlist
}) {

  const [foods, setFoods] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("All");

  const [sort, setSort] =
    useState("");


  useEffect(() => {

    setFoods(foodData);

  }, []);


  let filteredFoods =
    foods.filter((food) => {

      const searchMatch =
        food.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );


      const categoryMatch =
        category === "All" ||
        food.category === category;


      return (
        searchMatch &&
        categoryMatch
      );

    });


  if (sort === "low") {

    filteredFoods.sort(
      (a, b) =>
        a.price - b.price
    );

  }


  if (sort === "high") {

    filteredFoods.sort(
      (a, b) =>
        b.price - a.price
    );

  }


  return (
    

    <div>

      <section className="hero">

        <h1>
          🌼 Onam Sadhya 🌼
        </h1>

        <p>
          Traditional Kerala Sadhya
        </p>

        <p>
          Celebrate Onam with delicious
          traditional food!
        </p>

      </section>


      <div className="filter-section">

  {/* SEARCH */}

  <input
    type="text"
    placeholder="🔍 Search food..."
    value={search}
    onChange={(e) =>
      setSearch(e.target.value)
    }
    className="search-box"
  />


  {/* CATEGORY */}

  <select
    value={category}
    onChange={(e) =>
      setCategory(e.target.value)
    }
    className="filter-box"
  >

    <option value="All">
      All Categories
    </option>

    <option value="Rice">
      Rice
    </option>

    <option value="Curries">
      Curries
    </option>

    <option value="Vegetables">
      Vegetables
    </option>

    <option value="Pickles">
      Pickles
    </option>

    <option value="Pappadam">
      Pappadam
    </option>

    <option value="Sweets">
      Sweets
    </option>

    <option value="Desserts">
      Desserts
    </option>

    <option value="Drinks">
      Drinks
    </option>

  </select>


  {/* SORT */}

  <select
    value={sort}
    onChange={(e) =>
      setSort(e.target.value)
    }
    className="filter-box"
  >

    <option value="">
      Sort By
    </option>

    <option value="low">
      Price: Low to High
    </option>

    <option value="high">
      Price: High to Low
    </option>

  </select>

</div>

      <FoodList
        foods={filteredFoods}
        addToCart={addToCart}
        addToWishlist={addToWishlist}
      />

    </div>


  );

}

export default Home;