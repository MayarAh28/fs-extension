import { useAnecdotes } from "../hooks/useAnecdotes";

const AnecdoteList = () => {
  const { deleteAnecdote, anecdotes } = useAnecdotes();
  return (
    <div>
      <h2>Anecdotes</h2>
      <ul>
        {anecdotes.map((anecdote) => (
          <li key={anecdote.id}>
            {anecdote.content}{" "}
            <button onClick={() => deleteAnecdote(anecdote.id)}>delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AnecdoteList;
