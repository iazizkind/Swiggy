import { useState } from "react";
import Header from "./components/Header";
import RestaurantCard from "./components/RestaurantCard";
import Shimmer from "./components/Shimmer";
import useRestaurants from "./hooks/useRestaurants";

function App() {
  const { restaurants, isLoading } = useRestaurants();
  const [topRated, setTopRated] = useState(false);
  const [fastDelivery, setFastDelivery] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [sortBy, setSortBy] = useState("normal");

  // Step 1: keep only names that contain the search text
  let shownRestaurants = restaurants.filter((restaurant) =>
    restaurant.name.toLowerCase().includes(searchText.toLowerCase())
  );

  // Step 2: if the rating filter is ON, keep only 4.3 and above
  let finalShownResult;
  if (topRated) {
    finalShownResult = shownRestaurants.filter((restaurant) => restaurant.rating >= 4.3);
  } else {
    finalShownResult = shownRestaurants;
  }

  // Step 3: if fast delivery is ON, keep only 30 minutes or less
  if (fastDelivery) {
    finalShownResult = finalShownResult.filter((restaurant) => restaurant.deliveryTime <= 30);
  }

  // Step 4: sort a copy, depending on the dropdown choice
  if (sortBy === "high") {
    finalShownResult = [...finalShownResult].sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "low") {
    finalShownResult = [...finalShownResult].sort((a, b) => a.rating - b.rating);
  }

  // Decide how the rating button looks
  let ratingButtonClass;
  if (topRated) {
    ratingButtonClass = "Filter-btn Filter-btn-active";
  } else {
    ratingButtonClass = "Filter-btn";
  }

  // Decide how the fast delivery button looks
  let fastButtonClass;
  if (fastDelivery) {
    fastButtonClass = "Filter-btn Filter-btn-active";
  } else {
    fastButtonClass = "Filter-btn";
  }

  // While loading, show the shimmer cards
  let loadingMessege = null;
  if (isLoading) {
    loadingMessege = <Shimmer />;
  }

  // After loading, if nothing matches, show the "no results" message
  let emptyMessage = null;
  if (!isLoading && finalShownResult.length === 0) {
    emptyMessage = (
      <p className="Empty-message">
        No restaurants match your filters. Try removing one.
      </p>
    );
  }

  return (
    <div>
      <Header />
      <main className="Main">
        <h2 className="Main-title">Restaurants near you</h2>

        <div className="Filters">
          <input
            className="Search-input"
            type="text"
            placeholder="Search restaurants"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />

          <button className={ratingButtonClass} onClick={() => setTopRated(!topRated)}>
            Ratings 4.3+
          </button>

          <button className={fastButtonClass} onClick={() => setFastDelivery(!fastDelivery)}>
            Fast delivery
          </button>

          <select
            className="Sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="normal">Sort: Normal</option>
            <option value="high">Rating: high to low</option>
            <option value="low">Rating: low to high</option>
          </select>
        </div>

        {loadingMessege}
        {emptyMessage}

        <div className="Restaurant-grid">
          {finalShownResult.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              image={restaurant.image}
              name={restaurant.name}
              rating={restaurant.rating}
              time={restaurant.time}
              cuisines={restaurant.cuisines}
              area={restaurant.area}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;