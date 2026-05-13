'use client';
import React, { useEffect, useRef, useState } from 'react';

export type ChatMessage = { role: 'coach' | 'user'; content: string };

type CoachPanelProps = {
  messages: ChatMessage[];
  onSend: (text: string) => Promise<void>;
  onClose: () => void;
  isSending: boolean;
};

export const CoachPanel = ({ messages, onSend, onClose, isSending }: CoachPanelProps) => {
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function handleSend() {
    const text = input.trim();
    if (!text || isSending) return;
    setInput('');
    await onSend(text);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleSend();
  }

  return (
    <div className="coach">
      <div className="coach__header">
        <button className="coach__close" onClick={onClose} aria-label="Close coach">×</button>
      </div>
      <hr className="coach__divider" />

      <div className="coach__messages">
        {messages.length === 0 && (
          <div className="coach__message-row coach__message-row--coach">
            <div className="coach__bubble coach__bubble--coach">
              <span className="coach__sparkle">✦ </span>
              Ask me anything about this puzzle, or just wait — I&apos;ll roast you eventually.
            </div>
          </div>
        )}
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`coach__message-row coach__message-row--${msg.role}`}
          >
            <div className={`coach__bubble coach__bubble--${msg.role}`}>
              {msg.role === 'coach' && i === 0 && <span className="coach__sparkle">✦ </span>}
              {msg.content}
            </div>
          </div>
        ))}
        {isSending && (
          <div className="coach__message-row coach__message-row--coach">
            <div className="coach__bubble coach__bubble--coach coach__bubble--typing">
              <span className="coach__dot" /><span className="coach__dot" /><span className="coach__dot" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="coach__input-bar">
        <input
          className="coach__input"
          placeholder="Ask your coach..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isSending}
        />
        <button
          className="coach__send"
          onClick={handleSend}
          disabled={isSending || !input.trim()}
          aria-label="Send"
        >
          ↑
        </button>
      </div>
    </div>
  );
};
