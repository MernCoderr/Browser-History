import './index.css'

const BrowserHistoryItem = props => {
  const {BrowserDetails, deleteHistory} = props
  const {id, timeAccessed, logoUrl, title, domainUrl} = BrowserDetails

  const onDelete = () => {
    deleteHistory(id)
  }

  return (
    <li className="history-item">
      <div className="history-time-site-details">
        <p className="time">{timeAccessed}</p>
        <div className="site-details">
          <img alt="domain logo" src={logoUrl} className="logo" />
          <p className="title">{title}</p>
          <p className="domain-name">{domainUrl}</p>
        </div>
      </div>
      <button
        data-testid="delete"
        className="delete-button"
        type="button"
        onClick={onDelete}
      >
        <img
          alt="delete"
          src="https://assets.ccbp.in/frontend/react-js/delete-img.png"
        />
      </button>
    </li>
  )
}
export default BrowserHistoryItem
