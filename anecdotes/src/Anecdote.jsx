const Anecdote = (props) =>{
    return(
        <>
            <div>Anecdote: {props.anecdotes[props.selected]}</div>
            <div>Has {props.votes[props.selected]} votes.</div>
        </>
    )
}
export default Anecdote