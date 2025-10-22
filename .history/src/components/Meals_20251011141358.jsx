import { useEffect } from "react";
export default function Meals() {
  useEffect(() => {
    async function fetchMeals() {
      const respone = await fetch("http://localhost:5000/meals");
    }

    fetchMeals();
  }, []);
  return <ul id="meals"></ul>;
}
