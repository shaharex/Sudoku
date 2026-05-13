'use client';
import React from 'react';
import { Difficulty } from '../Difficulty';
import { Timer } from '../Timer';
import { Numbers } from '../Numbers';
import { Action } from '../Action';
import { Mode } from '../Mode';
import { CoachPanel, type ChatMessage } from '../CoachPanel';

type StatusSectionProps = {
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onClickNumber: (number: string) => void;
  onClickUndo: () => void;
  onClickErase: () => void;
  onClickHint: () => void;
  onClickMistakesMode: () => void;
  onClickFastMode: () => void;
  coachOpen: boolean;
  onCoachOpen: () => void;
  onCoachClose: () => void;
  chatMessages: ChatMessage[];
  onSend: (text: string) => Promise<void>;
  isSending: boolean;
};

export const StatusSection = (props: StatusSectionProps) => {
  return (
    <section className={`status${props.coachOpen ? ' status--chat' : ''}`}>
      <Timer />
      {props.coachOpen ? (
        <CoachPanel
          messages={props.chatMessages}
          onSend={props.onSend}
          onClose={props.onCoachClose}
          isSending={props.isSending}
        />
      ) : (
        <>
          <Difficulty onChange={props.onChange} />
          <Numbers onClickNumber={(number) => props.onClickNumber(number)} />
          <div className="status__actions">
            <Action action='undo' onClickAction={props.onClickUndo} />
            <Action action='erase' onClickAction={props.onClickErase} />
            <Action action='hint' onClickAction={props.onClickHint} />
            <Mode mode='mistakes' onClickMode={props.onClickMistakesMode} />
            <Mode mode='fast' onClickMode={props.onClickFastMode} />
            <button className="status__coach-btn" onClick={props.onCoachOpen}>✦ AI Coach</button>
          </div>
        </>
      )}
    </section>
  );
};
