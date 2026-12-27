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
        ...createdAnecdote,
        id: Math.round(Math.random() * 10000),
      })
    );
  };

  return {
    anecdotes,
    addAnecdote,
  };
};
