import { useEffect, useState } from "react";
import { Shimmer } from "./Shimmer";

const RestaurantMenu = () => {
  const [resInfo, setResInfo] = useState(null);
  const [resID, setResID] = useState(null);
  const [resMenu, setresMenu] = useState(null);

  useEffect(() => {
    fetchRestaurant();
  }, []);

  useEffect(() => {
    if(resID) {
    fetchMenu();
    }
  }, [resID]);

  const fetchMenu = async () => {
    const data = await fetch(
      `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=26.9124&lng=75.7873&restaurantId=${resID}`
    );

    // for empty url or empty response or wronf api endpoints
    if (!data.ok) {
      throw new Error(`HTTP error! Status: ${data.status}`);
    }

    const res = await data.json();
    console.log("menu response" , res);
    setresMenu(res);
  };

  const fetchRestaurant = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=26.9124&lng=75.7873&page_type=DESKTOP_WEB_LISTING"
    );
    const res = await data.json();
    const restaurants = res?.data?.cards?.find(
      (card) => card?.card?.card?.gridElements?.infoWithStyle?.restaurants
    )?.card?.card?.gridElements?.infoWithStyle?.restaurants;
    setResInfo(restaurants);
    setResID(restaurants?.[0]?.info?.id);
    // does not immediately change the resInfo variable inside the current
    // function execution.
    // It schedules a React state update and causes a re-render.
    // Because React state updates are asynchronous.
    // React will update resInfo after this function finishes, then re-render your component.
  };

  if (resInfo === null) return <Shimmer />;
  // initially this resInfo is null , so we dont have any data inside it
  const { name, cuisines, costForTwo } = resInfo?.[0]?.info || {};

  //   const {itemCards} = resInfo?.cards?.[2]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.[1]?.card?.card || {};

  return (
    <div className="menu">
      <h1>{name}</h1>
      <h3>{cuisines.join(", ")}</h3>
      <h3>{costForTwo}</h3>
      <h2>Menu</h2>
      <ul>
        <li></li>
        <li>Burger</li>
        <li>Diet Coke</li>
      </ul>
      {
      /* my swiggy api not working it should be like this from api
      not hardcoded.
       <ul>
        {
          itemCards.map((item)=> (
            <li key={item.card.info.id}>{item.card.info.name}</li>
          ))
        }
        <li></li>
        <li>{itemCards[0].card.info.name}</li>
        <li>{itemCards[1].card.info.name}</li>
      </ul> */
      }
    </div>
  );
};
// we are going to reuse this component , it will be the same
// component but we will have a dynamic data loaded inside this
export default RestaurantMenu;
