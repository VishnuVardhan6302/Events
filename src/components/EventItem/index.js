// Write your code here
import './index.css'

const EventItem = props => {
  const {itemDetails, getActiveActiveId} = props
  const {imageUrl, name, location, id} = itemDetails

  const activating = () => {
    getActiveActiveId(id)
  }

  return (
    <li className="event-item-container">
      <button type="button" onClick={activating} className="btn">
        <img className="img" src={imageUrl} alt="event" />
      </button>

      <p className="event-name">{name}</p>
      <p className="event-location">{location}</p>
    </li>
  )
}

export default EventItem
