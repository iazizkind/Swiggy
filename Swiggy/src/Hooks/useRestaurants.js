import { useState, useEffect } from "react";
import restaurantsData from "../utils/mockData";

function useRestaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setRestaurants(restaurantsData);
      setIsLoading(false);
    }, 2000);
  }, []);

  return { restaurants, isLoading };
}

export default useRestaurants;