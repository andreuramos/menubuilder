import {useState} from "react";
import {createDish, getCategories, getDishes, updateDish} from "../api/client";
import type {Dish, DishInput} from "../api/types";
import {DishForm} from "../components/DishForm";
import {ErrorMessage} from "../components/ErrorMessage";
import {formatQuantity} from "../format";
import {useResource} from "../hooks/useResource";

interface Catalog {
  dishes: Dish[];
  categories: string[];
}

async function loadCatalog(): Promise<Catalog> {
  const [dishes, categories] = await Promise.all([getDishes(), getCategories()]);
  return {dishes, categories};
}

/** "new" while creating a dish, the dish being edited, or null when the form is closed. */
type Editing = "new" | Dish | null;

export function DishesView() {
  const catalog = useResource(loadCatalog);
  const [editing, setEditing] = useState<Editing>(null);
  const [category, setCategory] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  if (catalog.loading && catalog.data === undefined) {
    return <p className="muted">Loading dishes…</p>;
  }
  if (catalog.error || !catalog.data) {
    return <ErrorMessage message={catalog.error} />;
  }
  const {dishes, categories} = catalog.data;

  async function save(input: DishInput) {
    const saved = editing === "new" || editing === null
      ? await createDish(input)
      : await updateDish(editing.id, input);
    const exists = dishes.some((dish) => dish.id === saved.id);
    catalog.setData({
      categories,
      dishes: exists ? dishes.map((dish) => (dish.id === saved.id ? saved : dish)) : [...dishes, saved],
    });
    setEditing(null);
  }

  if (editing !== null) {
    return (
      <DishForm
        key={editing === "new" ? "new" : editing.id}
        categories={categories}
        dish={editing === "new" ? undefined : editing}
        onSubmit={save}
        onCancel={() => setEditing(null)}
      />
    );
  }

  const term = search.trim().toLowerCase();
  const visible = dishes.filter((dish) =>
    (category === null || dish.category === category)
    && (term === ""
      || dish.name.toLowerCase().includes(term)
      || dish.ingredients.some((ingredient) => ingredient.name.includes(term))),
  );

  return (
    <section>
      <div className="section-header">
        <h2>Dishes</h2>
        <button className="primary" onClick={() => setEditing("new")}>New dish</button>
      </div>

      <div className="filters">
        <input
          type="search"
          aria-label="Search dishes"
          placeholder="Search by name or ingredient"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="chips" role="group" aria-label="Filter by category">
          {[null, ...categories].map((option) => (
            <button
              key={option ?? "all"}
              className="chip-button"
              aria-pressed={category === option}
              onClick={() => setCategory(option)}
            >
              {option ?? "all"}
            </button>
          ))}
        </div>
      </div>

      {dishes.length === 0 ? (
        <p className="muted">No dishes yet. Add a few so the menu can be generated.</p>
      ) : visible.length === 0 ? (
        <p className="muted">No dishes match the filters.</p>
      ) : (
        <ul className="dish-list">
          {visible.map((dish) => (
            <DishItem key={dish.id} dish={dish} onEdit={() => setEditing(dish)} />
          ))}
        </ul>
      )}
    </section>
  );
}

function DishItem({dish, onEdit}: {dish: Dish; onEdit: () => void}) {
  return (
    <li className="card dish-item">
      <details>
        <summary>
          <span className="dish-name">{dish.name}</span>
          <span className="chip">{dish.category}</span>
          <span className="muted small">
            {dish.ingredients.length} ingredient{dish.ingredients.length === 1 ? "" : "s"}
            {dish.recipe ? " · recipe" : ""}
          </span>
        </summary>
        <div className="dish-details">
          {dish.ingredients.length > 0 ? (
            <ul className="small">
              {dish.ingredients.map((ingredient) => (
                <li key={`${ingredient.name}|${ingredient.unit}`}>
                  {ingredient.name}: {formatQuantity(ingredient.quantity, ingredient.unit)}
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted small">No ingredients yet.</p>
          )}
          {dish.recipe ? <p className="recipe small">{dish.recipe}</p> : <p className="muted small">No recipe yet.</p>}
          <button onClick={onEdit} aria-label={`Edit ${dish.name}`}>Edit</button>
        </div>
      </details>
    </li>
  );
}
