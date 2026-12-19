import { useState } from "react";
import { useParams, Link } from "react-router";
import restaurantsData from "../utils/mockData";
import "./RestaurantMenu.css";

function RestaurantMenu() {
  const { id } = useParams();
  const [openCategory, setOpenCategory] = useState("Recommended");

  const restaurant = restaurantsData.find((item) => item.id === Number(id));

  // No restaurant with this id → show a message and stop here
  if (!restaurant) {
    return (
      <main className="Main">
        <h2 className="Main-title">Restaurant not found</h2>
        <Link to="/" className="Filter-btn">
          Go to home
        </Link>
      </main>
    );
  }

  // Open the clicked category, or close it if it's already open
  function toggleCategory(name) {
    if (openCategory === name) {
      setOpenCategory(null);
    } else {
      setOpenCategory(name);
    }
  }

  return (
    <main className="Main Menu">
      <Link to="/" className="Card-cuisines">
        ← Back to restaurants
      </Link>

      <div className="Menu-info">
        <h2 className="Main-title">{restaurant.name}</h2>
        <p className="Card-rating">★ {restaurant.rating} • {restaurant.time}</p>
        <p className="Card-cuisines">{restaurant.cuisines}</p>
        <p className="Card-area">{restaurant.area}</p>
      </div>

      {restaurant.menu.map((section) => {
        // Closed by default: down arrow, no dishes
        let arrow = "▼";
        let dishes = null;

        // If this is the open category: up arrow, show its dishes
        if (openCategory === section.category) {
          arrow = "▲";
          dishes = section.items.map((item) => {
            // Green mark for veg, red mark for non-veg
            let markClass = "Veg-mark";
            if (!item.isVeg) {
              markClass = "Veg-mark Nonveg-mark";
            }

            return (
              <div className="Menu-item" key={item.id}>
                <div className="Menu-dish">
                  <span className={markClass}>
                    <span className="Veg-dot"></span>
                  </span>
                  <span className="Menu-dish-name">{item.name}</span>
                  <span className="Menu-price">₹{item.price}</span>
                </div>
                <button className="Add-btn">ADD</button>
              </div>
            );
          });
        }

        return (
          <div className="Menu-section" key={section.category}>
            <h3
              className="Menu-category"
              onClick={() => toggleCategory(section.category)}
            >
              <span>
                {section.category} ({section.items.length})
              </span>
              <span>{arrow}</span>
            </h3>
            {dishes}
          </div>
        );
      })}
    </main>
  );
}

export default RestaurantMenu;