import Header from "./components/Header";
import RestaurantCard from "./components/RestaurantCard";
import restaurants from "./utils/mockData";

function App() {
  return (
    <div>
      <Header />
      <main className="Main">
        <h2 className="Main-title">Restaurants Near You</h2>
          <div className="Restaurantgrid">
            {restaurants.map((restaurant)=>(
              <RestaurantCard
                image={restaurant.image}
                name={restaurant.name}
                location={restaurant.location}
                cuisines={restaurant.cuisines}
                rating={restaurant.rating}
                time={restaurant.time}
              />
            ))} 
          </div>     
      </main>
    </div>
  );
}

export default App;