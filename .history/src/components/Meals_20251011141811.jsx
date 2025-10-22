import { useEffect } from "react";
export default function Meals() {
  useEffect(() => {
    async function fetchMeals() {
      try {
        const respone = await fetch("http://localhost:5000/meals");

        if (!respone.ok) {
          throw new Error("somthing went wrong fetching meals data...");
        }
        const meals = await respone.json();
      } catch (error) {}
    }

    fetchMeals();
  }, []);
  
  return <ul id="meals"></ul>;
}
 