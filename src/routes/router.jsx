import { createBrowserRouter } from "react-router-dom";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../Pages/Home";
import Category from "../Pages/Category";

const Router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    children:[
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/category/:id",
        element: <Category />,
        loader: () => fetch('/news.json').then(res => res.json())  // ✅
      },
    ], 
  },
  {
    path: "/about",
    element: <h1>About Page</h1>,
  },
  {
    path: "/contact",
    element: <h1>Contact Page</h1>,
  },
  {
    path: "/blog",
    element: <h1>Blog Page</h1>,
  }
]);

export default Router;
