// Write your code here
import './index.css'

const ActiveEventRegistrationDetails = props => {
  const {getStatus} = props

  const rederyettoregisterView = () => (
    <div className="container">
      <img
        className="img"
        src="https://assets.ccbp.in/frontend/react-js/events-register-img.png"
        alt="yet to register"
      />
      <p className="description">
        A live performance brings so much to your relationship with dance.
        Seeing dance live can often make you fall totally in love with this
        beautiful art form.
      </p>
      <button className="btns" type="button">
        Register Here
      </button>
    </div>
  )

  const renderregisteredView = () => (
    <div className="container">
      <img
        className="img"
        src="https://assets.ccbp.in/frontend/react-js/events-regestered-img.png "
        alt="registered"
      />
      <h1 className="heads">You have already registered for the event</h1>
    </div>
  )

  const renderRegistrationClosedView = () => (
    <div className="container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-registrations-closed-img.png"
        alt="registrations closed"
        className="img"
      />
      <h1 className="registered">Registrations Are Closed Now!</h1>
      <p className="desc">Stay tuned. We will reopen the registration soon!</p>
    </div>
  )

  const renderNoactiveEventsView = () => (
    <div className="container">
      <p className="descri">
        Click on an event, to view its registration details
      </p>
    </div>
  )

  const results = () => {
    switch (getStatus) {
      case 'YET_TO_REGISTER':
        return rederyettoregisterView()
      case 'REGISTERED':
        return renderregisteredView()
      case 'REGISTRATIONS_CLOSED':
        return renderRegistrationClosedView()

      default:
        return renderNoactiveEventsView()
    }
  }

  return results()
}

export default ActiveEventRegistrationDetails
