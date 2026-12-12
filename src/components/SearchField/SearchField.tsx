import { useEffect, useState } from 'react';
import { SearchIcon } from '../icons/icons';
import './SearchField.css';

interface SearchFieldProps {
  /** Says what this page searches; also the field's name for screen readers. */
  label: string;
  /** The applied search, from the URL. */
  value: string;
  onSearch: (query: string) => void;
}

/** Wait for a pause in typing: Safari blocks pages that change the URL on every keystroke. */
const typingPause = 200;

export default function SearchField({ label, value, onSearch }: SearchFieldProps) {
  const [draft, setDraft] = useState(value);
  // The last search this field and the URL agreed on, or that this field sent.
  const [sent, setSent] = useState(value);
  const [previousValue, setPreviousValue] = useState(value);

  // The URL changed. If this field didn't ask for it (Back, a navigation link), show the new search.
  if (value !== previousValue) {
    setPreviousValue(value);
    if (value !== sent) {
      setSent(value);
      setDraft(value);
    }
  }

  useEffect(() => {
    if (draft === sent) return;
    const timer = setTimeout(() => {
      setSent(draft);
      onSearch(draft);
    }, typingPause);
    return () => clearTimeout(timer);
  }, [draft, sent, onSearch]);

  return (
    <search>
      <label className="search-field">
        <SearchIcon />
        <span className="visually-hidden">{label}</span>
        <input
          className="search-field__input"
          type="search"
          placeholder={label}
          autoComplete="off"
          spellCheck={false} // titles and half-typed words would be read out as "misspelled"
          enterKeyHint="search"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
      </label>
    </search>
  );
}
