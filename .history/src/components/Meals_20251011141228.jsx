import { useEffect } from "react";
export default function Meals() {
  useEffect(()=>{
    async function fetchData(
        await fetch("http://localhost:5000/meals")
    )
  }, [])
  return <ul id="meals"></ul>;
}
