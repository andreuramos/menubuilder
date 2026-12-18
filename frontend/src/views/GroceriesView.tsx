import {useState} from "react";
import {ApiError, getGroceries} from "../api/client";
import type {GroceryItem, GroceryList} from "../api/types";
import {ErrorMessage} from "../components/ErrorMessage";
import {formatQuantity} from "../format";
import {useResource} from "../hooks/useResource";
import {useStoredSet} from "../hooks/useStoredSet";

/** Resolves to null when there is no menu yet, so the view can explain it instead of failing. */
async function loadGroceries(): Promise<GroceryList | null> {
  try {
    return await getGroceries();
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) {
      return null;
    }
    throw err;
  }
}

const itemKey = (item: GroceryItem) => `${item.name}|${item.unit}`;

export function GroceriesView() {
  const groceries = useResource(loadGroceries);

  if (groceries.loading && groceries.data === undefined) {
    return <p className="muted">Loading groceries…</p>;
  }
  if (groceries.error) {
    return <ErrorMessage message={groceries.error} />;
  }
  if (!groceries.data) {
    return (
      <section className="empty-state">
        <h2>No menu for this week yet</h2>
        <p className="muted">
          <a href="#menu">Generate the menu</a> first and its grocery list will show up here.
        </p>
      </section>
    );
  }
  return <Checklist list={groceries.data} />;
}

function Checklist({list}: {list: GroceryList}) {
  const [checked, toggle] = useStoredSet(`groceries:${list.year}-${list.weekNumber}`);
  const [copied, setCopied] = useState(false);
  const pending = list.items.filter((item) => !checked.has(itemKey(item)));

  async function copyPending() {
    const text = pending.map((item) => `- ${item.name}: ${formatQuantity(item.quantity, item.unit)}`).join("\n");
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section>
      <div className="section-header">
        <h2>
          Groceries for week {list.weekNumber}, {list.year}
        </h2>
        {/* the clipboard api only exists in secure contexts (https or localhost) */}
        {list.items.length > 0 && navigator.clipboard && (
          <button onClick={copyPending} disabled={pending.length === 0}>
            {copied ? "Copied!" : "Copy pending items"}
          </button>
        )}
      </div>
      {list.items.length === 0 ? (
        <p className="muted">
          The dishes of this week have no ingredients. <a href="#dishes">Add them to your dishes</a>.
        </p>
      ) : (
        <>
          <p className="muted small">
            {list.items.length - pending.length} of {list.items.length} in the basket
          </p>
          <ul className="card checklist">
            {list.items.map((item) => {
              const key = itemKey(item);
              return (
                <li key={key} className={checked.has(key) ? "done" : undefined}>
                  <label>
                    <input type="checkbox" checked={checked.has(key)} onChange={() => toggle(key)} />
                    <span className="item-name">{item.name}</span>
                    <span className="item-quantity">{formatQuantity(item.quantity, item.unit)}</span>
                  </label>
                  <span className="muted small">{item.dishes.join(", ")}</span>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}
