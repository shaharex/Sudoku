'use client';
import React from 'react';
import { useSudokuContext } from '../../context/SudokuContext';

type GameSectionProps = {
  onClick: (indexOfArray: number) => void
};

// Linear cell indices (row * 9 + col) that form the "S" shape
const S_CELLS = new Set([
  2, 3, 4, 5, 6,         // Row 0: cols 2-6
  10, 11,                // Row 1: cols 1-2
  19, 20,                // Row 2: cols 1-2
  29, 30, 31, 32, 33,   // Row 3: cols 2-6
  41, 42,                // Row 4: cols 5-6
  50, 51,                // Row 5: cols 5-6
  56, 57, 58, 59, 60,   // Row 6: cols 2-6
  64, 65,                // Row 7: cols 1-2
  74, 75, 76, 77, 78,   // Row 8: cols 2-6
]);

export const GameSection = (props: GameSectionProps) => {
  const rows = [0,1,2,3,4,5,6,7,8];
  let { numberSelected,
        gameArray,
        fastMode,
        cellSelected,
        initArray,
        won } = useSudokuContext();

  // eslint-disable-next-line
  function _isCellRelatedToSelectedCell(row: number, column: number) {
    if (cellSelected === row * 9 + column) {
      return true;
    }
    let rowOfSelectedCell = Math.floor(cellSelected / 9);
    let columnOfSelectedCell = cellSelected % 9;
    if (rowOfSelectedCell === row || columnOfSelectedCell === column) {
      return true;
    }
    return [  [0,3,0,3],
              [0,3,3,6],
              [0,3,6,9],
              [3,6,0,3],
              [3,6,3,6],
              [3,6,6,9],
              [6,9,0,3],
              [6,9,3,6],
              [6,9,6,9]
            ].some((array) => {
              if (rowOfSelectedCell > array[0]-1 && row > array[0]-1 &&
                  rowOfSelectedCell < array[1] && row < array[1] &&
                  columnOfSelectedCell > array[2]-1 && column > array[2]-1 &&
                  columnOfSelectedCell < array[3] && column < array[3])
                  return true;
              return false;
            });
  }

  function _isCellSameAsSelectedCell(row: number, column: number) {
    if (fastMode) {
      if (numberSelected === gameArray[row * 9 + column]) {
        return true;
      }
      return false;
    } else {
      if (cellSelected === row * 9 + column) {
        return true;
      }
      if (gameArray[cellSelected] === '0') {
        return false;
      }
      if (gameArray[cellSelected] === gameArray[row * 9 + column]) {
        return true;
      }
    }
  }

  function _selectedCell(indexOfArray: number, value: string, highlight: string, isSCell: boolean, delay: string) {
    const sCls = isSCell ? ' game__cell--s-part' : '';
    const style = { transitionDelay: delay };
    if (value !== '0') {
      if (initArray[indexOfArray] === '0') {
        return (
          <td className={`game__cell game__cell--userfilled game__cell--${highlight}selected${sCls}`} style={style} key={indexOfArray} onClick={() => props.onClick(indexOfArray)}>{value}</td>
        );
      } else {
        return (
          <td className={`game__cell game__cell--filled game__cell--${highlight}selected${sCls}`} style={style} key={indexOfArray} onClick={() => props.onClick(indexOfArray)}>{value}</td>
        );
      }
    } else {
      return (
        <td className={`game__cell game__cell--${highlight}selected${sCls}`} style={style} key={indexOfArray} onClick={() => props.onClick(indexOfArray)}></td>
      );
    }
  }

  function _unselectedCell(indexOfArray: number, value: string, isSCell: boolean, delay: string) {
    const sCls = isSCell ? ' game__cell--s-part' : '';
    const style = { transitionDelay: delay };
    if (value !== '0') {
      if (initArray[indexOfArray] === '0') {
        return (
          <td className={`game__cell game__cell--userfilled${sCls}`} style={style} key={indexOfArray} onClick={() => props.onClick(indexOfArray)}>{value}</td>
        );
      } else {
        return (
          <td className={`game__cell game__cell--filled${sCls}`} style={style} key={indexOfArray} onClick={() => props.onClick(indexOfArray)}>{value}</td>
        );
      }
    } else {
      return (
        <td className={`game__cell${sCls}`} style={style} key={indexOfArray} onClick={() => props.onClick(indexOfArray)}></td>
      );
    }
  }

  return (
    <section className={won ? "game game--solved" : "game"}>
      <table className="game__board">
        <tbody>
          {
            rows.map((row) => {
              return (
                <tr className="game__row" key={row}>
                  {
                    rows.map((column) => {
                      const indexOfArray = row * 9 + column;
                      const value = gameArray[indexOfArray];
                      const isSCell = S_CELLS.has(indexOfArray);
                      // Edges animate first (delay 0), center animates last
                      const dist = Math.min(row, 8 - row, column, 8 - column);
                      const delay = `${dist * 0.15}s`;

                      if (cellSelected === indexOfArray) {
                        return _selectedCell(indexOfArray, value, 'highlight', isSCell, delay);
                      }

                      if (fastMode) {
                        if (numberSelected !== '0' && _isCellSameAsSelectedCell(row, column)) {
                          return _selectedCell(indexOfArray, value, '', isSCell, delay);
                        } else {
                          return _unselectedCell(indexOfArray, value, isSCell, delay);
                        }
                      } else {
                        if (cellSelected !== -1 && _isCellSameAsSelectedCell(row, column)) {
                          return _selectedCell(indexOfArray, value, '', isSCell, delay);
                        } else {
                          return _unselectedCell(indexOfArray, value, isSCell, delay);
                        }
                      }
                    })
                  }
                </tr>
              );
            })
          }
        </tbody>
      </table>
    </section>
  );
};
