import {Component} from 'react'
import './index.css'

class FruitsCounter extends Component {
  state = {mango: 0, banana: 0}

  eatMango = () => {
    this.setState(prevstate => ({mango: prevstate.mango + 1}))
  }

  eatBanana = () => {
    this.setState(prevstate => ({banana: prevstate.banana + 1}))
  }

  render() {
    const {mango, banana} = this.state
    return (
      <div className="fruit_bg">
        <div className="container_bg">
          <h1>
            Bob ate <span>{mango}</span> mangoes <span>{banana}</span> bananas
          </h1>
          <div className="fruit_container">
            <div className="image_container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/mango-img.png"
                alt="mango"
                className="fruit_image"
              />
              <button type="button" onClick={this.eatMango}>
                Eat Mango
              </button>
            </div>
            <div className="image_container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/banana-img.png"
                alt="banana"
                className="fruit_image"
              />
              <button type="button" onClick={this.eatBanana}>
                Eat Banana
              </button>
            </div>
          </div>
        </div>
        <div></div>
      </div>
    )
  }
}

export default FruitsCounter
