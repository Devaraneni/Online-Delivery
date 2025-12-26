import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import routes from "../routes/devRoutes"; // path from App.js to your routes file

function App() {
  return (
    <Router>
      <nav>
        {routes
          .filter(route => route.path !== "*")
          .map(route => (
            <Link key={route.path} to={route.path} style={{marginRight: "10px"}}>
            </Link>
          ))}
      </nav>

      <Routes>
        {routes.map(route => (
          <Route key={route.path} path={route.path} element={route.element} />
        ))}
      </Routes>
    </Router>
  );
}

export default App;


