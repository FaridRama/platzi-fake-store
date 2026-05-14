import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Template from "../Template";
import Products from "../pages/Products";
import Dashboard from "../pages/Dashboard";
import CategoryProducts from "../pages/CategoryProducts";
import Login from "../pages/Login";
import Cart from "../pages/Cart";
import { auth, nonAuth } from "../middleware/auth";
import Checkout from "../pages/Checkout";
// import Contoh from "../pages/Contoh";

// variable yang mentimpan daftar routing, di export biar bisa dipake di file lain
export const router = createBrowserRouter([
  {
    path: "/",
    element: <Template />,
    // mengisi ke Outlet di template.jsx
    children: [
      {
        path: "/", // url path
        element: <App />, // file yang akan di tampilkan
      },
      {
        path: "/products",
        element: <Products />,
      },
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        // path dinamis (:)
        path: "/products/category/:categoryId",
        element: <CategoryProducts />,
      },
      // {
      //   path: "/contoh",
      //   element: <Contoh />,
      // },
    ],
  },
  {
    path: "/",
    element: <Template />,
    // memanggil middleware sebelum menjalankan path didalam sini
    loader: auth,
    children: [
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/checkout",
        element: <Checkout />,
      },
    ],
  },
  {
    path: "/",
    element: <Template />,
    // memanggil middleware sebelum menjalankan path didalam sini
    loader: nonAuth,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
    ],
  },
]);
