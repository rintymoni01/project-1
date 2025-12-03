
import './index.css'
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Layout/Root';
import Home from './Page/Home/Home';
import Features from './Page/Features/Features';
import Pages from './Page/Pages/Pages';
import Contact from './Page/Contact/Contact';
import Blog from './Page/Blogs/Blog';

const router = createBrowserRouter([
 {
    path: "/",
    element: <Root />,
    children: [
      {
       index:true,
        element:<Home></Home>,
      },
      {
        path: "/features",
        element: <Features></Features>,
      },
      {
        path: "/pages",
        element: <Pages></Pages>,
      },
       {
        path: "/blog",
        element: <Blog></Blog>,
      },
       {
        path: "/contact",
        element: <Contact></Contact>,
      }
    ]
  },
]);
const root = document.getElementById("root");

// miss rinty moni

ReactDOM.createRoot(root).render(
  <RouterProvider router={router} />,
);

