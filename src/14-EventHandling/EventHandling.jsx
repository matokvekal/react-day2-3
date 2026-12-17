/*
 * 14-EventHandling  ·  Fix the buttons that fire at the wrong time
 * ------------------------------------------------------------------
 * What we learn: Attach event handlers correctly, pass arguments to them, read values from the event object, and prevent default browser behavior.
 * Concepts: event handlers, passing arguments, event object, preventDefault
 *
 * Task:
 *   1. Open the DevTools console. Every handler logs a line that starts with '[14-EventHandling]'.
 *   2. Bug 1: "Say hello" logs when the page renders, not when you click it. Fix the 'onClick'.
 *   3. Bug 2: the "Delete" buttons log the *event object* instead of the item id. Pass the id with an arrow function.
 *   4. Bug 3: submitting the form reloads the whole page. Prevent the default behavior and log the typed name.
 *   5. Add an 'onChange' to the input that logs 'event.target.value'.
 *
 * Expected result:
 *   - There is no "Hello!" log on render. Each click on "Say hello" logs exactly once.
 *   - "Delete #2" logs '[14-EventHandling] delete item 2'.
 *   - Submitting logs '[14-EventHandling] submitted: <name>', and the page does not reload.
 *   - Typing logs every value.
 */
import './EventHandling.css';

const items = [
  { id: 1, label: 'Item #1' },
  { id: 2, label: 'Item #2' },
  { id: 3, label: 'Item #3' },
];

// Helper (not part of the exercise): logs to the console AND shows the last message in the box
function log(...args) {
  console.log('[14-EventHandling]', ...args);
  const box = document.getElementById('ex14-log');
  if (box) box.textContent = 'console: ' + args.join(' ');
}

function EventHandling() {
  const sayHello = () => log('Hello!');
  const handleDelete = (id) => log('delete item', id);

  const handleSubmit = (event) => {
    // TODO 14-EventHandling (bug 3): stop the page reload, then log the name
    const name = event.target.elements.name.value;
    log('submitted:', name);
    event.target.reset(); // reset() clears all the inputs of the form
  };

  return (
    <div className="EventHandling">
      {/* TODO 14-EventHandling (bug 1): this logs on every render instead of on click */}
      <button type="button" onClick={sayHello()}>
        Say hello
      </button>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.label}{' '}
            {/* TODO 14-EventHandling (bug 2): pass item.id, not the event */}
            <button type="button" onClick={handleDelete}>
              Delete #{item.id}
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit}>
        {/* TODO 14-EventHandling: log event.target.value on every change, with log(...) */}
        <input name="name" placeholder="Your name" />
        <button type="submit">Clear</button>
      </form>

      <code id="ex14-log" className="EventHandling__log">console:</code>
    </div>
  );
}

export default EventHandling;
