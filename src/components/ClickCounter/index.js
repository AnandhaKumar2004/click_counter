import {Component} from 'react' // Correct import statement
import './index.css'

class Counter extends Component {
  state = {count: 0}

  onIncrement = () => {
    this.setState(prevState => ({count: prevState.count + 1}))
  }

  render() {
    const {count} = this.state
    return (
      <div className="bg-container">
        <div className="container">
          <h1>
            The Button has been clicked <span className="pink">{count}</span>{' '}
            times
          </h1>
          <p>Click the button to increase the count!</p>
          <button className="button" onClick={this.onIncrement}>
            Click Me!
          </button>
        </div>
      </div>
    )
  }
}
export default Counter
