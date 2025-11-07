import { useEffect, useState } from "react"
import { useParams } from "react-router"

function BrewDetail() {

    const { id } = useParams()
    const [fullDetails, setFullDetails] = useState(null)

    useEffect(() => {
        const getBrewDetail = async () => {
            const response = await fetch(
                `https://api.openbrewerydb.org/v1/breweries/${id}`
            )
                const data = await response.json()
                setFullDetails(data)
        }
        getBrewDetail().catch(console.error)
    }, [id])

    return (
        <div>
            {fullDetails ? (
                <div>
                    <h2>{fullDetails.name}</h2>
                    <p>{fullDetails.city}, {fullDetails.state}</p>
                    <p>{fullDetails.street}</p>
                    <a href={fullDetails.website_url} target="_blank" >Visit Website</a>
                </div>
            ) : (
                <p>Loading...</p>
            )}
        </div>
    )
}
export default BrewDetail