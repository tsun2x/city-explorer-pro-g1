// FILE: src/App.jsx
import React from "react"
import { Routes, Route, Link } from "react-router-dom"
import CityDetails from "./pages/CityDetails"

export default function App() {
  return (
    <div>
      <h1>City Explorer</h1>
      <nav>
        <Link to="/">Home</Link> | <Link to="/cities/lakeside-city">Sample City</Link>
      </nav>

      <Routes>
        <Route path="/" element={<h2>Welcome Home!</h2>} />
        <Route path="/cities/:slug/*" element={<CityDetails />} />
        <Route path="*" element={<h2>Page Not Found</h2>} />
      </Routes>
    </div>
  )
}
