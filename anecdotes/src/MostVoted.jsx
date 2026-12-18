import Anecdote from "./Anecdote"

const MostVoted = (props) => {
    const mostVoted = props.votes.indexOf(Math.max(...props.votes))
    return(
        <Anecdote anecdotes={props.anecdotes} selected={mostVoted} votes={props.votes}/>
    )
}

export default MostVoted