import { useEffect, useState } from 'react'

export type Bowler = {
  bowlerID: number
  bowlerFirstName: string | null
  bowlerMiddleInit: string | null
  bowlerLastName: string | null
  teamName: string
  bowlerAddress: string | null
  bowlerCity: string | null
  bowlerState: string | null
  bowlerZip: string | null
  bowlerPhoneNumber: string | null
}

function formatName(bowler: Bowler) {
  return [bowler.bowlerFirstName, bowler.bowlerMiddleInit, bowler.bowlerLastName]
    .filter(Boolean)
    .join(' ')
}

function BowlerTable() {
  const [bowlers, setBowlers] = useState<Bowler[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchBowlers = async () => {
      try {
        const response = await fetch('/api/bowlers')

        if (!response.ok) {
          throw new Error('Unable to load bowlers.')
        }

        const data: Bowler[] = await response.json()
        setBowlers(data)
      } catch {
        setError('Unable to load bowlers. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchBowlers()
  }, [])

  if (loading) {
    return <p>Loading bowlers...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Bowler Name</th>
          <th>Team Name</th>
          <th>Address</th>
          <th>City</th>
          <th>State</th>
          <th>Zip</th>
          <th>Phone Number</th>
        </tr>
      </thead>
      <tbody>
        {bowlers.map((bowler) => (
          <tr key={bowler.bowlerID}>
            <td>{formatName(bowler)}</td>
            <td>{bowler.teamName}</td>
            <td>{bowler.bowlerAddress}</td>
            <td>{bowler.bowlerCity}</td>
            <td>{bowler.bowlerState}</td>
            <td>{bowler.bowlerZip}</td>
            <td>{bowler.bowlerPhoneNumber}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default BowlerTable