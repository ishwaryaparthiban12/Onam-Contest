import {
  useState,
  useEffect
} from "react";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./components/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Wishlist from "./pages/Wishlist";
import Footer from "./components/Footer";

import "./App.css";


function App() {

  // CART
  const [cart, setCart] = useState(() => {

    const savedCart =
      localStorage.getItem("cart");

    return savedCart
      ? JSON.parse(savedCart)
      : [];

  });


  // WISHLIST
  const [wishlist, setWishlist] =
    useState(() => {

      const savedWishlist =
        localStorage.getItem("wishlist");

      return savedWishlist
        ? JSON.parse(savedWishlist)
        : [];

    });


  // ORDERS
  const [orders, setOrders] =
    useState(() => {

      const savedOrders =
        localStorage.getItem("orders");

      return savedOrders
        ? JSON.parse(savedOrders)
        : [];

    });


  // DARK MODE
  const [darkMode, setDarkMode] =
    useState(() => {

      const savedMode =
        localStorage.getItem("darkMode");

      return savedMode === "true";

    });


  // SAVE CART
  useState(() => {

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );

  });


  // ADD TO CART
  const addToCart = (food) => {

    const existingItem =
      cart.find(
        (item) => item.id === food.id
      );

    if (existingItem) {

      setCart(

        cart.map((item) =>

          item.id === food.id
            ? {
                ...item,
                quantity:
                  item.quantity + 1
              }
            : item

        )

      );

    } else {

      setCart([

        ...cart,

        {
          ...food,
          quantity: 1
        }

      ]);

    }

  };


  // INCREASE
  const increaseQuantity = (id) => {

    setCart(

      cart.map((item) =>

        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity + 1
            }
          : item

      )

    );

  };


  // DECREASE
  const decreaseQuantity = (id) => {

    setCart(

      cart
        .map((item) =>

          item.id === id
            ? {
                ...item,
                quantity:
                  item.quantity - 1
              }
            : item

        )
        .filter(
          (item) => item.quantity > 0
        )

    );

  };


  // REMOVE
  const removeFromCart = (id) => {

    setCart(

      cart.filter(
        (item) => item.id !== id
      )

    );

  };


  // WISHLIST
  const addToWishlist = (food) => {

    const exists =
      wishlist.some(
        (item) => item.id === food.id
      );

    if (!exists) {

      setWishlist([
        ...wishlist,
        food
      ]);

    }

  };


  // REMOVE WISHLIST
  const removeFromWishlist = (id) => {

    setWishlist(

      wishlist.filter(
        (item) => item.id !== id
      )

    );

  };


  // TOTAL ITEMS
  const cartCount = cart.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );


  // SAVE DATA TO LOCAL STORAGE
  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

  localStorage.setItem(
    "wishlist",
    JSON.stringify(wishlist)
  );

  localStorage.setItem(
    "orders",
    JSON.stringify(orders)
  );

  localStorage.setItem(
    "darkMode",
    darkMode
  );

  useEffect(() => {

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

}, [cart]);


useEffect(() => {

  localStorage.setItem(
    "wishlist",
    JSON.stringify(wishlist)
  );

}, [wishlist]);


useEffect(() => {

  localStorage.setItem(
    "orders",
    JSON.stringify(orders)
  );

}, [orders]);


useEffect(() => {

  localStorage.setItem(
    "darkMode",
    darkMode
  );

}, [darkMode]);


  return (

    <BrowserRouter>

      <div
        className={
          darkMode
            ? "App dark"
            : "App"
        }
      >

        <Navbar
          cartCount={cartCount}
          wishlistCount={wishlist.length}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />


        <Routes>

          {/* HOME */}

          <Route
            path="/"
            element={
              <Home
                addToCart={addToCart}
                addToWishlist={addToWishlist}
              />
            }
          />


          {/* CART */}

          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                increaseQuantity={
                  increaseQuantity
                }
                decreaseQuantity={
                  decreaseQuantity
                }
                removeFromCart={
                  removeFromCart
                }
              />
            }
          />


          {/* CHECKOUT */}

          <Route
            path="/checkout"
            element={
              <Checkout
                cart={cart}
                setCart={setCart}
                orders={orders}
                setOrders={setOrders}
              />
            }
          />


          {/* ORDERS */}

          <Route
            path="/orders"
            element={
              <Orders
                orders={orders}
              />
            }
          />


          {/* WISHLIST */}

          <Route
            path="/wishlist"
            element={
              <Wishlist
                wishlist={wishlist}
                addToCart={addToCart}
                removeFromWishlist={
                  removeFromWishlist
                }
              />
            }
          />
         

        </Routes>
         <Footer />

      </div>

    </BrowserRouter>

  );
}

export default App;