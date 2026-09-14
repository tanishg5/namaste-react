import { useState } from "react";
import "./App.css";
import Header from "./components/Header.jsx";
import { Body } from "./components/Body.jsx";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Error from "./components/Error.jsx";
import RestaurantMenu from "./components/RestaurantMenu.jsx";
function App() {
  return <RouterProvider router={appRouter} />;
}
const appRouter = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Header />
        <Outlet/>
      </>
    ), 
    children: [
      {
        path: "/",
        element: <Body/> 
      },
      {
        path: "/about",
        element: <About />,
        errorElement: <Error />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/restaurant/:resId",
        element: <RestaurantMenu />,
        // here it is dynamic routing , here resID will change according to the restaurant it is restaurant id unique id
      }
    ],
    errorElement: <Error />,
  },
  // {
  //   path: "/about",
  //   element: <About/>,
  //   errorElement: <Error/>,
  // },
  // {
  //   path: "/contact",
  //   element: <Contact/>
  // }
]);

export default App;
