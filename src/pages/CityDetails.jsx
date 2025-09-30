// Import React and required hooks from react-router-dom
import React from 'react'
import { useParams, Link, Outlet, useNavigate, useLocation } from 'react-router-dom'

// Import city data (JSON file with cities info)
import citiesData from '../data/cities.json'

// Import helper functions for formatting numbers and area
import { fmtNumber, fmtArea } from '../utils/formatters'

export default function CityDetails() {
  // Get the `slug` (city identifier) from the URL like /cities/lakeside-city
  const { slug } = useParams()

  // Get the current location object (contains pathname + search query params)
  const location = useLocation()

  // Hook for navigation (going back or programmatically moving to another page)
  const navigate = useNavigate()

  // Find the city object that matches the slug from URL
  const city = citiesData.find(c => c.slug === slug)

  // If the city is not found (invalid slug), show an error message
  if (!city) {
    return (
      <div className="container">
        <h2>City not found</h2>
      </div>
    )
  }

  // Otherwise render the city details page
  return (
    <div className="container page-city">
      {/* Back button: goes to the previous page in history */}
      <button onClick={() => navigate(-1)}>← Back</button>

      {/* City name */}
      <h2>{city.name}</h2>

      {/* City meta info: region, population, area */}
      <p>
        {city.region} • Population: {fmtNumber(city.population)} • Area:{' '}
        {fmtArea(city.area)}
      </p>

      {/* City description */}
      <p>{city.description}</p>

      {/* Sub-navigation for nested routes */}
      <nav className="subnav">
        {/* Overview tab: stays on /cities/:slug */}
        {/* Notice how we add location.search (query params) so filters/sorting remain in URL */}
        <Link to={`/cities/${slug}${location.search}`}>Overview</Link>

        {/* Attractions tab: goes to /cities/:slug/attractions */}
        <Link to={`/cities/${slug}/attractions${location.search}`}>
          Attractions
        </Link>
      </nav>

      {/* Outlet: where nested routes (Overview / Attractions) will render */}
      <Outlet />

      {/* Fallback: if current path is just /cities/:slug (overview),
          show a quick link to Attractions below the Outlet */}
      {location.pathname === `/cities/${slug}` && (
        <div style={{ marginTop: '1rem' }}>
          <Link to={`/cities/${slug}/attractions${location.search}`}>
            → See Top Attractions in {city.name}
          </Link>
        </div>
      )}
    </div>
  )
}
