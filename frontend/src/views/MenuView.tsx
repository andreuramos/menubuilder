import {useState} from "react";
import {generateMenu, getMenu, replaceDish} from "../api/client";
import {WEEKDAYS, type Dish, type Weekday} from "../api/types";
import {ErrorMessage} from "../components/ErrorMessage";
import {capitalize} from "../format";
import {useResource} from "../hooks/useResource";

export function MenuView() {
  const menu = useResource(getMenu);
  const [busy, setBusy] = useState<Weekday | "all" | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  async function run(target: Weekday | "all", action: () => Promise<void>) {
    setBusy(target);
    setActionError(null);
    try {
      await action();
    } catch (err) {
      setActionError((err as Error).message);
    } finally {
      setBusy(null);
    }
  }

  const generate = () => run("all", async () => menu.setData(await generateMenu()));

  const regenerate = () => {
    if (window.confirm("Generate a new menu? This replaces every dish of the week.")) {
      generate();
    }
  };

  const swap = (slot: Weekday) => run(slot, async () => menu.setData(await replaceDish(slot)));

  if (menu.loading && menu.data === undefined) {
    return <p className="muted">Loading menu…</p>;
  }
  if (menu.error) {
    return <ErrorMessage message={menu.error} />;
  }

  if (!menu.data) {
    return (
      <section className="empty-state">
        <h2>No menu for this week yet</h2>
        <p className="muted">Generate one from your dishes. You can swap single days afterwards.</p>
        <button className="primary" onClick={generate} disabled={busy !== null}>
          {busy === "all" ? "Generating…" : "Generate menu"}
        </button>
        <ErrorMessage message={actionError} />
      </section>
    );
  }

  return (
    <section>
      <div className="section-header">
        <h2>
          Week {menu.data.weekNumber}, {menu.data.year}
        </h2>
        <button onClick={regenerate} disabled={busy !== null}>
          {busy === "all" ? "Generating…" : "Regenerate"}
        </button>
      </div>
      <ErrorMessage message={actionError} />
      <ol className="week">
        {WEEKDAYS.map((weekday) => (
          <DayCard
            key={weekday}
            weekday={weekday}
            dish={menu.data!.dishes[weekday]}
            busy={busy === weekday}
            disabled={busy !== null}
            onSwap={() => swap(weekday)}
          />
        ))}
      </ol>
    </section>
  );
}

interface DayCardProps {
  weekday: Weekday;
  dish: Dish | null;
  busy: boolean;
  disabled: boolean;
  onSwap: () => void;
}

function DayCard({weekday, dish, busy, disabled, onSwap}: DayCardProps) {
  const [showRecipe, setShowRecipe] = useState(false);

  return (
    <li className="card day" aria-label={capitalize(weekday)}>
      <div className="day-header">
        <h3>{capitalize(weekday)}</h3>
        {dish && <span className="chip">{dish.category}</span>}
      </div>
      {dish ? (
        <>
          <p className="dish-name">{dish.name}</p>
          {dish.ingredients.length > 0 ? (
            <p className="muted small">{dish.ingredients.map((ingredient) => ingredient.name).join(", ")}</p>
          ) : (
            <p className="muted small">No ingredients yet</p>
          )}
          {dish.recipe && (
            <button className="link small" onClick={() => setShowRecipe(!showRecipe)} aria-expanded={showRecipe}>
              {showRecipe ? "Hide recipe" : "Show recipe"}
            </button>
          )}
          {showRecipe && <p className="recipe small">{dish.recipe}</p>}
        </>
      ) : (
        <p className="muted">No dish available</p>
      )}
      <button className="swap" onClick={onSwap} disabled={disabled}>
        {busy ? "Swapping…" : dish ? "Swap" : "Try again"}
      </button>
    </li>
  );
}
