"use client";

import { useState } from "react";

export function NameInput({
  value,
  onChange,
  max = 10,
}: {
  value: string[];
  onChange: (names: string[]) => void;
  max?: number;
}) {
  const [draft, setDraft] = useState("");

  const add = () => {
    const trimmed = draft.trim();
    if (!trimmed || value.length >= max) return;
    onChange([...value, trimmed]);
    setDraft("");
  };

  const remove = (i: number) =>
    onChange(value.filter((_, idx) => idx !== i));

  return (
    <div>
      <label className="block text-sm font-medium mb-1">
        Імена для поминання (до {max})
      </label>
      <div className="flex gap-2">
        <input
          className="input"
          placeholder="Ім'я в родовому відмінку (Марії, Івана…)"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
        />
        <button
          type="button"
          onClick={add}
          disabled={!draft.trim() || value.length >= max}
          className="btn-outline disabled:opacity-40"
        >
          Додати
        </button>
      </div>
      {value.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {value.map((n, i) => (
            <li
              key={i}
              className="flex items-center gap-2 rounded-full bg-gold-50 px-3 py-1 text-sm"
            >
              <span>{n}</span>
              <button
                type="button"
                onClick={() => remove(i)}
                className="text-gold-700 hover:text-gold-600"
                aria-label={`Видалити ${n}`}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
