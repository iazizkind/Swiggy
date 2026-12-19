import { Link } from "react-router";

function Cart() {
  return (
    <main className="Main">
      <h2 className="Main-title">Your cart</h2>
      <p className="Empty-message">Your cart is empty.</p>
      <Link to="/" className="Filter-btn">
        Browse restaurants
      </Link>
    </main>
  );
}

export default Cart;