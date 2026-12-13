import { useState } from "react";
import "./App.css";
import { lazy, Suspense } from "react";
import Header from "./components/Header.jsx";
import { Body } from "./components/Body.jsx";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Error from "./components/Error.jsx";
import RestaurantMenu from "./components/RestaurantMenu.jsx";
// chunking 
// code splitting 
// dynamic bundling 
// lazy loading 
// on demand loading 
// dynamic import 
// 

const Grocery = lazy(()=>import("./components/Grocery.jsx"));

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
        path: "/grocery",
        element: <Suspense fallback={<h1>Loading........</h1>}><Grocery/></Suspense>,
      },
      {
        path: "/restaurant/:resID",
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
