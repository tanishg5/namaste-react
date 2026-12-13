import { useEffect, useState } from "react";
import mockMenu from "./mockMenu.json";

const useRestaurantMenu = (resID) => {
    const [resInfo, setResInfo] = useState(null);

    useEffect(() => {
        fetchData();
    }, [resID]);

    // Swiggy API blocks localhost requests (empty response / proxy 401),
    // so we use mock data shaped like the real Swiggy menu response.
    const fetchData = async () => {
        // Real API version (use when it works):
        // const data = await fetch(
        //     `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=26.9124&lng=75.7873&restaurantId=${resID}`
        // );
        // const json = await data.json();
        // setResInfo(json.data);
        setResInfo(mockMenu.data);
    };

    return resInfo;
};

export default useRestaurantMenu;
