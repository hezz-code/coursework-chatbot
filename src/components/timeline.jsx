/**
 * @fileoverview Timeline of key events in the life of Queen Elizabeth II,
 * rendered as a row of focusable items, each showing a year and a short
 * description.
 */

/**
 * A single event on the timeline.
 *
 * @typedef {Object} TimelineEvent
 * @property {number} year - The year the event happened. Also used as the React `key`, so it must be unique.
 * @property {string} info - Short description of the event.
 */

/**
 * Events to display, in chronological order (oldest first).
 * @type {TimelineEvent[]}
 */
const events = [
  { year: 1926, info: "Born in London on 21 April." },
  { year: 1947, info: "Married Prince Philip at Westminster Abbey on 20 November." },
  { year: 1952, info: "Became Queen on 6 February, after her father, King George VI, died." },
  { year: 1953, info: "Crowned at Westminster Abbey on 2 June." },
  { year: 1977, info: "Celebrated her Silver Jubilee, marking 25 years as Queen." },
  { year: 2012, info: "Celebrated her Diamond Jubilee, marking 60 years as Queen." },
  { year: 2022, info: "Marked her Platinum Jubilee (70 years). She died at Balmoral on 8 September." },
];

/**
 * Timeline component.
 *
 * Renders one `.timeline-item` per entry in {@link events}. Each item is
 * keyboard-focusable (`tabIndex={0}`) so the event details can be revealed on
 * focus as well as on hover (assuming the CSS handles `:focus` on
 * `.timeline-item`).
 *
 * @component
 * @returns {JSX.Element} The rendered timeline.
 */
function Timeline() {
  return (
    <div className="timeline">
      {events.map((event) => (
        <div className="timeline-item" key={event.year} tabIndex={0}>
          <div className="timeline-box">{event.info}</div>
          <span className="timeline-dot"></span>
          <span>{event.year}</span>
        </div>
      ))}
    </div>
  );
}

export default Timeline;