import { useState } from 'react'

const Button = ({ onClick, text }) => {
  return <button onClick={onClick}>{text}</button>
}

const StatisticsLine = ({ text, value }) => {
  return (
    <tr>
      <td>{text}</td>
      <td>{value}</td>
    </tr>
  )
}

const Statistics = ({ good, neutral, bad }) => {
  const handleAverage = () => {
    return (good + (bad * -1)) / (good + neutral + bad)
  }

  const positivePercentage = () => {
    return (good / (good + neutral + bad)) * 100 + "%"
  }

  return (
    <>
      <h1>Statistics:</h1>
      {good + neutral + bad > 0 ? (
        <table>
          <tbody>
            <StatisticsLine text="Good" value={good} />
            <StatisticsLine text="Neutral" value={neutral} />
            <StatisticsLine text="Bad" value={bad} />
            <StatisticsLine text="Total" value={good + bad + neutral} />
            <StatisticsLine text="Average" value={handleAverage()} />
            <StatisticsLine text="Positive" value={positivePercentage()} />
          </tbody>
        </table>
      ) : (
        <div>
          No feedback given
        </div>
      )}
    </>
  )
}

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <div>
      <h1>Give us your Feedback!</h1>
      <Button onClick={() => setGood(good + 1)} text="Good" />
      <Button onClick={() => setNeutral(neutral + 1)} text="Neutral" />
      <Button onClick={() => setBad(bad + 1)} text="Bad" />
      <Statistics good={good} neutral={neutral} bad={bad} />
    </div>
  )
}

export default App