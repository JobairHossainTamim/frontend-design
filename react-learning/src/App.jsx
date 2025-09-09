import React from "react";
import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import Navbar from "./components/Navbar/Navbar";
import PublicPage from "./pages/publicPage/PublicPage";
import CourseDetails from "./pages/course-details/course-details";
import Cart from "./pages/Cart/Cart";

function App() {
  const routes = [
    { path: "/", element: <PublicPage />, exact: true },
    { path: "/home", element: <Home /> },
    { path: "/course-details", element: <CourseDetails /> },
    { path: "/cart", element: <Cart /> },
  ];

  return (
    <div className="font-jost">
      <Router>
        {/* Global Navbar */}
        <Navbar />

        {/* Main Routing Logic */}
        <Routes>
          {routes.map(({ path, element, exact }, index) => (
            <Route key={index} path={path} element={element} exact={exact} />
          ))}
        </Routes>
      </Router>
    </div>
  );
}

export default App;
