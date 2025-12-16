import './index.css'

const TeamCard = props => {
  const {teamDetails} = props
  const {name, teamImageUrl} = teamDetails

  return (
    <li className="team-card">
      <img src={teamImageUrl} alt={name} className="team-logo" />
      <p className="team-name">{name}</p>
    </li>
  )
}

export default TeamCard
