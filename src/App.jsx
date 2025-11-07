import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import BreweryCharts from './Components/BreweryCharts.jsx'
import './App.css'

function App() {
  const [list, setList] = useState(null)
  const [searchInput, setSearchInput] = useState("")
  const [stateFilter, setStateFilter] = useState("All")


  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(
        'https://api.openbrewerydb.org/v1/breweries'
      )
      const data = await response.json()
      setList(data)
    }
    fetchData().catch(console.error)
  }, [])

  // unique states for filter dropdown
  const allStates = list?.map(b => b.state) || []
  const validStates = allStates.filter(s => s && s !== "N/A")
  const uniqueStates = [...new Set(validStates)]



  // search function
  const searchItems = searchValue => {
    setSearchInput(searchValue)
  }

  const getFilteredBreweries = () => {
    if (!list) return[]

    return list.filter(brewery =>{
      
      if (brewery.state === "N/A" || brewery.name === "N/A") return false
      
      if (stateFilter !== "All" && brewery.state !== stateFilter) return false
      
      if (searchInput && !brewery.name.toLowerCase().includes(searchInput.toLowerCase())) {
        return false
      }
      return true
    })
  }
  
  const displayedBreweries = getFilteredBreweries()
  const totalBreweries = displayedBreweries.length


  return (
    <>
      <div className="whole-page">
        <h1>Brewery Dashboard</h1>

        <BreweryCharts />

        <div className="stats">
          <h2>Summary Statistics</h2>
          <p>Total Breweries Found: {totalBreweries}</p>
        </div>

        <input
          type="text"
          placeholder="Search Breweries..."
          value={searchInput}
          onChange={(e) => searchItems(e.target.value)}
        />


        <select
          value={stateFilter}
          onChange={(e) => setStateFilter(e.target.value)}
          className="state-filter"
        >
          <option value="All">All States</option>
          {uniqueStates.sort().map(state => (
            <option key={state} value={state}>{state}</option>
          ))}
        </select>

        <h2>Brewery List</h2>
        <ul>
          {displayedBreweries.map(brewery => (
            <li key={brewery.id}>
              <Link to={`/brewDetails/${brewery.id}`}>
                {brewery.name} --- {brewery.state}
              </Link>
            </li>
          ))}
        </ul>

      </div>
    </>
  )
}

export default App
