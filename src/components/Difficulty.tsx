'use client';
import React from 'react';
import { useSudokuContext } from '../context/SudokuContext';

type DifficultyProps = {
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
};

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'] as const;

export const Difficulty = (props: DifficultyProps) => {
  const { difficulty } = useSudokuContext();

  function handleClick(value: string) {
    props.onChange({ target: { value } } as React.ChangeEvent<HTMLSelectElement>);
  }

  return (
    <div className="status__difficulty">
      <span className="status__difficulty-text">Difficulty</span>
      <div className="difficulty-seg">
        {DIFFICULTIES.map((d) => (
          <button
            key={d}
            className={`difficulty-seg__option${difficulty === d ? ' difficulty-seg__option--active' : ''}`}
            onClick={() => handleClick(d)}
          >
            {d}
          </button>
        ))}
      </div>
    </div>
  );
};
