'use client';
import React, { useState, useEffect, useRef } from 'react';
import moment from 'moment';
import { createClient } from '../lib/supabase';
import { useNewGame } from '../context/NewGameContext';
import { GameSection } from './layout/GameSection';
import { StatusSection } from './layout/StatusSection';
import { Footer } from './layout/Footer';
import { type ChatMessage } from './CoachPanel';
import { getUniqueSudoku } from '../solver/UniqueSudoku';
import { useSudokuContext, SudokuProvider } from '../context/SudokuContext';
import { useAuth } from '../context/AuthContext';

export const Game = () => (
  <SudokuProvider>
    <GameInner />
  </SudokuProvider>
);

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

/**
 * Game is the main React component.
 */
const GameInner: React.FC<{}> = () => {
  /**
   * All the variables for holding state:
   * gameArray: Holds the current state of the game.
   * initArray: Holds the initial state of the game.
   * solvedArray: Holds the solved position of the game.
   * difficulty: Difficulty level - 'Easy', 'Medium' or 'Hard'
   * numberSelected: The Number selected in the Status section.
   * timeGameStarted: Time the current game was started.
   * mistakesMode: Is Mistakes allowed or not?
   * fastMode: Is Fast Mode enabled?
   * cellSelected: If a game cell is selected by the user, holds the index.
   * history: history of the current game, for 'Undo' purposes.
   * overlay: Is the 'Game Solved' overlay enabled?
   * won: Is the game 'won'?
   */
  let { numberSelected, setNumberSelected,
        gameArray, setGameArray,
        difficulty, setDifficulty,
        timeGameStarted, setTimeGameStarted,
        fastMode, setFastMode,
        cellSelected, setCellSelected,
        initArray, setInitArray,
        won, setWon } = useSudokuContext();
  const { user } = useAuth();
  const supabase = createClient();
  const { register } = useNewGame();
  const newGameCallbackRef = useRef<() => void>(() => {});
  // Keep ref current so the persistent header always calls the latest version
  newGameCallbackRef.current = _createNewGame;
  let [ mistakesMode, setMistakesMode ] = useState<boolean>(false);
  let [ history, setHistory ] = useState<string[][]>([]);
  let [ solvedArray, setSolvedArray ] = useState<string[]>([]);
  let [ overlay, setOverlay ] = useState<boolean>(false);
  let [ completionTime, setCompletionTime ] = useState<string>('0:00');
  const solveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Coach state
  const [coachOpen, setCoachOpen] = useState(false);
  const [coachHint, setCoachHint] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isSending, setIsSending] = useState(false);
  const autoFiredRef = useRef<Set<number>>(new Set());

  // Coach helpers
  function pick<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }
  function addCoachMessage(content: string) {
    setChatMessages(prev => [...prev, { role: 'coach', content }]);
  }

  const MISTAKE_POOL = [
    "Bold move. Wrong, but bold.",
    "That's... one way to do it. It's not, but okay.",
    "Interesting choice. Chaotic, but interesting.",
  ];
  const WIN_POOL = [
    "Finally. The puzzle was starting to feel lonely.",
    "And the crowd goes mild.",
  ];
  const AUTO_THRESHOLDS = [
    { mins: 3, tier: 0, pool: ["Still thinking? No rush… well, actually there is a timer.", "The puzzle is starting to wonder if you forgot about it."] },
    { mins: 5, tier: 1, pool: ["My 3-year-old cousin solved this in 4 minutes. Just saying.", "Bold strategy. Staring at it until it solves itself."] },
    { mins: 8, tier: 2, pool: ["At this pace you'll finish before breakfast. Tomorrow's breakfast.", "I've seen slower solves. Once. In a museum exhibit."] },
    { mins: 12, tier: 3, pool: ["I've seen glaciers move faster than this solve.", "The puzzle has aged. It now qualifies for a senior discount."] },
  ];

  /**
   * Creates a new game and initializes the state variables.
   */
  function _createNewGame(e?: React.ChangeEvent<HTMLSelectElement>) {
    if (solveTimerRef.current) {
      clearTimeout(solveTimerRef.current);
      solveTimerRef.current = null;
    }
    let [ temporaryInitArray, temporarySolvedArray ] = getUniqueSudoku(difficulty, e);

    setInitArray(temporaryInitArray);
    setGameArray(temporaryInitArray);
    setSolvedArray(temporarySolvedArray);
    setNumberSelected('0');
    setTimeGameStarted(moment());
    setCellSelected(-1);
    setHistory([]);
    setWon(false);
    setOverlay(false);
    setChatMessages([]);
    setCoachHint(null);
    autoFiredRef.current.clear();
  }

  /**
   * Checks if the game is solved.
   */
  function _isSolved(index: number, value: string) {
    if (gameArray.every((cell: string, cellIndex: number) => {
          if (cellIndex === index)
            return value === solvedArray[cellIndex];
          else
            return cell === solvedArray[cellIndex];
        })) {
      return true;
    }
    return false;
  }

  /**
   * Fills the cell with the given 'value'
   * Used to Fill / Erase as required.
   */
  function _fillCell(index: number, value: string) {
    if (initArray[index] === '0') {
      // Direct copy results in interesting set of problems, investigate more!
      let tempArray = gameArray.slice();
      let tempHistory = history.slice();

      // Can't use tempArray here, due to Side effect below!!
      tempHistory.push(gameArray.slice());
      setHistory(tempHistory);

      tempArray[index] = value;
      setGameArray(tempArray);

      if (_isSolved(index, value)) {
        const elapsed = Math.round(moment().diff(timeGameStarted, 'seconds'));
        setCompletionTime(formatTime(elapsed));
        setWon(true);
        solveTimerRef.current = setTimeout(() => setOverlay(true), 1800);
        addCoachMessage(pick(WIN_POOL));
        if (user) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          supabase.from('game_stats').insert({
            user_id: user.id,
            difficulty,
            completion_time_seconds: elapsed,
          } as any).then(({ error }: { error: { message: string } | null }) => {
            if (error) console.warn('Failed to save game stat:', error.message);
          });
        }
      }
    }
  }

  /**
   * A 'user fill' will be passed on to the
   * _fillCell function above.
   */
  function _userFillCell(index: number, value: string) {
    if (value !== '0' && value !== solvedArray[index]) {
      addCoachMessage(pick(MISTAKE_POOL));
    }
    if (mistakesMode) {
      if (value === solvedArray[index]) {
        _fillCell(index, value);
      }
      // wrong fill blocked silently in mistakes mode
    } else {
      _fillCell(index, value);
    }
  }

  /**
   * On Click of a Game cell.
   */
  function onClickCell(indexOfArray: number) {
    if (fastMode && numberSelected !== '0') {
      _userFillCell(indexOfArray, numberSelected);
    }
    setCellSelected(indexOfArray);
  }

  /**
   * On Change Difficulty,
   * 1. Update 'Difficulty' level
   * 2. Create New Game
   */
  function onChangeDifficulty(e: React.ChangeEvent<HTMLSelectElement>) {
    setDifficulty(e.target.value);
    _createNewGame(e);
  }

  /**
   * On Click of Number in Status section,
   * either fill cell or set the number.
   */
  function onClickNumber(number: string) {
    if (fastMode) {
      setNumberSelected(number)
    } else if (cellSelected !== -1) {
      _userFillCell(cellSelected,number);
    }
  }

  /**
   * On Click Undo,
   * try to Undo the latest change.
   */
  function onClickUndo() {
    if(history.length) {
      let tempHistory = history.slice();
      let tempArray = tempHistory.pop();
      setHistory(tempHistory);
      if (tempArray !== undefined)
        setGameArray(tempArray);
    }
  }

  /**
   * On Click Erase,
   * try to delete the cell.
   */
  function onClickErase() {
    if(cellSelected !== -1 && gameArray[cellSelected] !== '0') {
      _fillCell(cellSelected, '0');
    }
  }

  /**
   * On Click Hint,
   * fill the selected cell if its empty or wrong number is filled.
   */
  function onClickHint() {
    if (cellSelected !== -1) {
      _fillCell(cellSelected, solvedArray[cellSelected]);
    }
  }

  /**
   * Toggle Mistakes Mode
   */
  function  onClickMistakesMode() {
    setMistakesMode(!mistakesMode);
  }

  /**
   * Toggle Fast Mode
   */
  function onClickFastMode() {
    if (fastMode) {
      setNumberSelected('0');
    }
    setCellSelected(-1);
    setFastMode(!fastMode);
  }

  async function sendMessage(text: string) {
    const userMsg: ChatMessage = { role: 'user', content: text };
    const next = [...chatMessages, userMsg];
    setChatMessages(next);
    setIsSending(true);
    try {
      const res = await fetch('/api/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next, boardState: gameArray }),
      });
      const text = await res.text();
      let reply = 'Something went wrong. Try again.';
      try {
        const data = JSON.parse(text);
        if (data.message) reply = data.message;
      } catch {
        // non-JSON response, keep fallback message
      }
      setChatMessages(m => [...m, { role: 'coach', content: reply }]);
    } catch {
      setChatMessages(m => [...m, { role: 'coach', content: 'Network error. Try again.' }]);
    } finally {
      setIsSending(false);
    }
  }

  /**
   * Close the overlay on Click.
   */
  function onClickOverlay() {
    setOverlay(false);
    _createNewGame();
  }

  /**
   * On load, create a New Game and register with persistent header.
   */
  useEffect(() => {
    _createNewGame();
    newGameCallbackRef.current = _createNewGame;
    register(() => newGameCallbackRef.current());
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-roast timer
  useEffect(() => {
    if (won) return;
    const id = setInterval(() => {
      const elapsed = moment().diff(timeGameStarted, 'seconds');
      for (const { mins, tier, pool } of AUTO_THRESHOLDS) {
        if (elapsed >= mins * 60 && !autoFiredRef.current.has(tier)) {
          autoFiredRef.current.add(tier);
          setCoachHint(pick(pool));
        }
      }
    }, 15000);
    return () => clearInterval(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [won, timeGameStarted]);


  return (
    <>
      <div className={overlay?"container blur":"container"}>
        <div className="innercontainer">
          <div className="game__col">
            <GameSection
              onClick={(indexOfArray: number) => onClickCell(indexOfArray)}
            />
            {!user && (
              <a href="/register" className="coach__upsell">
                <span className="coach__upsell-icon">✦</span>
                <span className="coach__upsell-text">Solve any puzzle with AI Coach</span>
                <span className="coach__upsell-cta">Sign up free →</span>
              </a>
            )}
            {coachHint && !coachOpen && (
              <button
                className="coach__hint"
                onClick={() => { setCoachOpen(true); setCoachHint(null); }}
              >
                <span className="coach__hint-fire">🔥</span>
                <span className="coach__hint-text">{coachHint}</span>
                <span className="coach__hint-cta">Ask coach →</span>
              </button>
            )}
          </div>
          <StatusSection
            onClickNumber={(number: string) => onClickNumber(number)}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onChangeDifficulty(e)}
            onClickUndo={onClickUndo}
            onClickErase={onClickErase}
            onClickHint={onClickHint}
            onClickMistakesMode={onClickMistakesMode}
            onClickFastMode={onClickFastMode}
            coachOpen={coachOpen}
            onCoachOpen={() => setCoachOpen(true)}
            onCoachClose={() => setCoachOpen(false)}
            chatMessages={chatMessages}
            onSend={sendMessage}
            isSending={isSending}
          />
        </div>
        <Footer />
      </div>
      <div
        className={overlay ? "overlay overlay--visible" : "overlay"}
        onClick={onClickOverlay}
      >
        <div className="overlay__card" onClick={(e) => e.stopPropagation()}>
          <p className="overlay__title">Puzzle Complete</p>
          <p className="overlay__time">{completionTime}</p>
          <p className="overlay__time-label">Time</p>
          <button className="overlay__play-again" onClick={onClickOverlay}>Play Again</button>
        </div>
      </div>
    </>
  );
}
