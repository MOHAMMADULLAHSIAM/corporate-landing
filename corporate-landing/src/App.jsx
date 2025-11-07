
import './App.css'


import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Home from './Pages/Home';
import RootLayout from './Conponents/RootLayout';
import page from './Pages/page';
import Service from './Pages/Service';
import Portfolio from './Pages/Portfolio';
import Contact from './Pages/Contact';
import Blog from './Pages/Blog';



const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "Page", Component: page },
      { path: "Service", Component: Service },
      { path: "Portfolio", Component: Portfolio },
      { path: "Contact", Component: Contact },
      { path: "Blog", Component: Blog },
    ],
  },
]);



function App() {

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
