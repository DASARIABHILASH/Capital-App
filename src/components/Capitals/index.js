import './index.css'
import {Component} from 'react'

const countryAndCapitalsList = [
  {
    id: 'NEW_DELHI',
    capitalDisplayText: 'New Delhi',
    country: 'India',
  },
  {
    id: 'LONDON',
    capitalDisplayText: 'London',
    country: 'United Kingdom',
  },
  {
    id: 'PARIS',
    capitalDisplayText: 'Paris',
    country: 'France',
  },
  {
    id: 'KATHMANDU',
    capitalDisplayText: 'Kathmandu',
    country: 'Nepal',
  },
  {
    id: 'HELSINKI',
    capitalDisplayText: 'Helsinki',
    country: 'Finland',
  },
]
class Capitals extends Component {
  state = {COOL: countryAndCapitalsList[0].id}

  on = event => {
    this.setState({COOL: event.target.value})
  }

  render() {
    const {COOL} = this.state
    const h = countryAndCapitalsList.find(each => each.id === COOL).country

    return (
      <div className="div1">
        <div className="div2">
          <h1 className="h1">Countries And Capitals</h1>
          <div className="ul">
            <select className="select" onChange={this.on}>
              {countryAndCapitalsList.map(each => (
                <option key={each.id} value={each.id}>
                  {each.capitalDisplayText}
                </option>
              ))}
            </select>
            <h1 className="h3">is capital of which country</h1>
          </div>
          <p className="p4">{h}</p>
        </div>
      </div>
    )
  }
}
export default Capitals
// Write your code here
