import { useEffect, useState } from "react";
import MealItem from "./MealItem/jsx";

export default function Meals() {
  const [loadedMeals, setLoadedMeals] = useState([]);
  useEffect(() => {
    async function fetchMeals() {
      try {
        const respone = await fetch("http://localhost:5000/meals");

        if (!respone.ok) {
          throw new Error("somthing went wrong fetching meals data...");
        }
        const meals = await respone.json();
        setLoadedMeals(meals);
      } catch (error) {}
    }

    fetchMeals();
  }, []);

  return (
    <ul id="meals">
      {loadedMeals.map((meal) => (
        <MealItem key={meal.id} meal={meal} />
      ))}
    </ul>
  );
}
