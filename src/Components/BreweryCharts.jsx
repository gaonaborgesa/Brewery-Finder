import { useEffect, useState } from 'react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

function BreweryCharts() {
  const [typeData, setTypeData] = useState([])
  const [stateData, setStateData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAndProcessData = async () => {
      try {
        const response = await fetch('https://api.openbrewerydb.org/v1/breweries')
        const data = await response.json()
        
        // Process data for brewery types
        const typeCounts = {}
        data.forEach(brewery => {
          if (brewery.brewery_type) {
            typeCounts[brewery.brewery_type] = (typeCounts[brewery.brewery_type] || 0) + 1
          }
        })
        
        const typeChartData = Object.entries(typeCounts).map(([type, count]) => ({
          type: type.charAt(0).toUpperCase() + type.slice(1).replace('_', ' '),
          count: count
        })).sort((a, b) => b.count - a.count)
        
        // Process data for top 10 states
        const stateCounts = {}
        data.forEach(brewery => {
          if (brewery.state && brewery.state !== "N/A") {
            stateCounts[brewery.state] = (stateCounts[brewery.state] || 0) + 1
          }
        })
        
        const stateChartData = Object.entries(stateCounts)
          .map(([state, count]) => ({
            state: state,
            breweries: count
          }))
          .sort((a, b) => b.breweries - a.breweries)
          .slice(0, 10)
        
        setTypeData(typeChartData)
        setStateData(stateChartData)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching brewery data:', error)
        setLoading(false)
      }
    }
    
    fetchAndProcessData()
  }, [])

  if (loading) {
    return <div>Loading charts...</div>
  }

  return (
    <div className="charts-container">
      <div className="chart-wrapper">
        <h2>Breweries by Type</h2>
        <p className="chart-description">Distribution of brewery types in the dataset</p>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={typeData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="type" angle={-45} textAnchor="end" height={100} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" fill="#3498db" name="Number of Breweries" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-wrapper">
        <h2>Top 10 States by Brewery Count</h2>
        <p className="chart-description">States with the highest number of breweries</p>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={stateData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="state" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="breweries" 
              stroke="#e74c3c" 
              strokeWidth={3}
              name="Number of Breweries"
              dot={{ fill: '#e74c3c', r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default BreweryCharts