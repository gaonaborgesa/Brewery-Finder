import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [list, setList] = useState(null)
  const [filteredResults, setFilteredResults] = useState([])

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
    if (searchValue !== "") {
      const filteredData = list?.filter(brewery =>
        brewery.state !== "N/A" &&
        brewery.name !== "N/A" &&
        brewery.name.toLowerCase().includes(searchValue.toLowerCase()) &&
        (stateFilter === "All" || brewery.state === stateFilter)
      )
      setFilteredResults(filteredData || [])
    }
  }





  // Calculate statistics
  const totalBreweries = list?.length || 0


  return (
    <>
      <div className="whole-page">
        <h1>List of Breweries</h1>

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


        <ul>
          {searchInput.length > 0
            ? filteredResults
              .map(brewery => (
                <li key={brewery.id}>{brewery.name} - {brewery.state}</li>
              ))
            : list
              ?.filter(brewery =>
                brewery.state !== "N/A" &&
                brewery.name !== "N/A" &&
                (stateFilter === "All" || brewery.state === stateFilter)
              )
              .map(brewery => (
                <li key={brewery.id}>{brewery.name} - {brewery.state}</li>
              ))}
        </ul>

      </div>
    </>
  )
}

export default App
