import './index.css'

const LatestMatch = ({latestMatchDetails}) => {
  const {
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
    manOfTheMatch,
    date,
    venue,
    result,
    umpires,
  } = latestMatchDetails

  return (
    <div className="latest-match-container">
      <h2 className="latest-match-heading">Latest Match</h2>
      <div className="match-details">
        <p>{competingTeam}</p>
        <img
          src={competingTeamLogo}
          alt={`latest match ${competingTeam}`}
          className="competing-team-logo"
        />
        <p>{firstInnings}</p>
        <p>{secondInnings}</p>
        <p>{manOfTheMatch}</p>
        <p>{date}</p>
        <p>{venue}</p>
        <p>{result}</p>
        <p>{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
