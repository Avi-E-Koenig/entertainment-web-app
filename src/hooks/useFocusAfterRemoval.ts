import { useEffect, useRef, type MouseEvent } from 'react';

const toggles = '[aria-pressed]';

/**
 * Removing a bookmark on the bookmarks page removes the button that was pressed, and the browser
 * then drops keyboard focus to the top of the page. This moves it to the button that took its
 * place, else to the last one left, else to the page heading.
 */
export function useFocusAfterRemoval(itemCount: number) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pressedIndex = useRef(-1);

  function handleClickCapture(event: MouseEvent<HTMLDivElement>) {
    const pressed = (event.target as Element).closest(toggles);
    pressedIndex.current = [...event.currentTarget.querySelectorAll(toggles)].indexOf(pressed!);
  }

  useEffect(() => {
    const index = pressedIndex.current;
    pressedIndex.current = -1;
    if (index === -1) return; // the list changed for another reason
    const left = [...containerRef.current!.querySelectorAll<HTMLElement>(toggles)];
    const heading = containerRef.current!.querySelector<HTMLElement>('h1');
    (left[index] ?? left.at(-1) ?? heading)?.focus();
  }, [itemCount]);

  return { ref: containerRef, onClickCapture: handleClickCapture };
}
