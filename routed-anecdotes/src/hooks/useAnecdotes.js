import { useEffect, useState } from "react";
import anecdoteService from "../services/anecdotes";

export const useAnecdotes = () => {
  const [anecdotes, setAnecdotes] = useState([]);

  useEffect(() => {
    anecdoteService.getAll().then((data) => setAnecdotes(data));
  }, []);

  const addAnecdote = async (anecdote) => {
    const createdAnecdote = await anecdoteService.createNew(anecdote);
    setAnecdotes(
      anecdotes.concat({
        createdAnecdote,
      })
    );
  };

  const deleteAnecdote = async (id) => {
    await anecdoteService.remove(id);
    setAnecdotes((anecdotes) =>
      anecdotes.filter((anecdote) => anecdote.id !== id)
    );
  };

  return {
    anecdotes,
    addAnecdote,
    deleteAnecdote,
  };
};
