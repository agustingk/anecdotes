import { useState } from 'react'
import Button from './Button'
import Anecdote from './Anecdote'
import Title from './Title'
import MostVoted from './MostVoted'

const App = () => {

  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]
   
  const [votes, setVotes] = useState([0,0,0,0,0,0,0,0])

  const [selected, setSelected] = useState(0)

  const handleVote = (index) =>{
    const copy = [...votes]
    copy[index]=copy[index]+1
    setVotes(copy)
  }

  function getRandomInt(anecdotes) {
    return Math.floor(Math.random() * anecdotes.length)
  }

  const handleAnecdote = () => {
    setSelected(getRandomInt(anecdotes))
  }

  return (
    <div>
      <Title title='Anecdote of the day'/>

      <Anecdote anecdotes={anecdotes} selected={selected} votes={votes}/>
      <Button onClick={handleAnecdote} text='Next anecdote'/>
      <Button onClick={() => handleVote(selected)} text='vote'/>

      <Title title='Anecdote with most votes'/>
      <MostVoted anecdotes={anecdotes} votes={votes}/>
    </div>
  )
}

export default App