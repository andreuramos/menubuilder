import {useId, useState, type FormEvent} from "react";
import type {Dish, DishInput} from "../api/types";
import {ErrorMessage} from "./ErrorMessage";

const UNIT_SUGGESTIONS = ["g", "kg", "ml", "l", "tbsp", "tsp", "pinch"];

interface IngredientRow {
  name: string;
  quantity: string;
  unit: string;
}

const emptyRow = (): IngredientRow => ({name: "", quantity: "", unit: ""});

interface DishFormProps {
  categories: string[];
  dish?: Dish;
  onSubmit: (input: DishInput) => Promise<void>;
  onCancel: () => void;
}

export function DishForm({categories, dish, onSubmit, onCancel}: DishFormProps) {
  const id = useId();
  const [name, setName] = useState(dish?.name ?? "");
  const [category, setCategory] = useState(dish?.category ?? categories[0] ?? "");
  const [rows, setRows] = useState<IngredientRow[]>(() =>
    dish && dish.ingredients.length > 0
      ? dish.ingredients.map((ingredient) => ({
        name: ingredient.name,
        quantity: String(ingredient.quantity),
        unit: ingredient.unit === "unit" ? "" : ingredient.unit,
      }))
      : [emptyRow()],
  );
  const [recipe, setRecipe] = useState(dish?.recipe ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateRow = (index: number, changes: Partial<IngredientRow>) =>
    setRows(rows.map((row, i) => (i === index ? {...row, ...changes} : row)));

  const removeRow = (index: number) => setRows(rows.filter((_, i) => i !== index));

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onSubmit({
        name,
        category,
        recipe,
        ingredients: rows
          .filter((row) => row.name.trim() !== "" || row.quantity.trim() !== "")
          .map((row) => ({name: row.name, quantity: Number(row.quantity), unit: row.unit || undefined})),
      });
    } catch (err) {
      setError((err as Error).message);
      setSaving(false);
    }
  }

  return (
    <form className="card dish-form" onSubmit={submit}>
      <h2>{dish ? `Edit ${dish.name}` : "New dish"}</h2>

      <div className="field-row">
        <label className="field grow">
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} required autoFocus />
        </label>
        <label className="field">
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>

      <fieldset className="ingredients">
        <legend>Ingredients</legend>
        <datalist id={`${id}-units`}>
          {UNIT_SUGGESTIONS.map((unit) => <option key={unit} value={unit} />)}
        </datalist>
        {rows.map((row, index) => (
          <div className="ingredient-row" key={index}>
            <input
              aria-label={`Ingredient ${index + 1} name`}
              placeholder="e.g. potato"
              value={row.name}
              onChange={(e) => updateRow(index, {name: e.target.value})}
            />
            <input
              aria-label={`Ingredient ${index + 1} quantity`}
              placeholder="Qty"
              type="number"
              min="0"
              step="any"
              value={row.quantity}
              onChange={(e) => updateRow(index, {quantity: e.target.value})}
            />
            <input
              aria-label={`Ingredient ${index + 1} unit`}
              placeholder="unit"
              list={`${id}-units`}
              value={row.unit}
              onChange={(e) => updateRow(index, {unit: e.target.value})}
            />
            <button
              type="button"
              className="link danger"
              aria-label={`Remove ingredient ${index + 1}`}
              onClick={() => removeRow(index)}
            >
              ✕
            </button>
          </div>
        ))}
        <button type="button" className="link" onClick={() => setRows([...rows, emptyRow()])}>
          + Add ingredient
        </button>
        <p className="muted small">Leave the unit empty for things you count (2 eggs, 1 chicken).</p>
      </fieldset>

      <label className="field">
        Recipe
        <textarea
          rows={6}
          value={recipe}
          onChange={(e) => setRecipe(e.target.value)}
          placeholder="Steps to cook it…"
        />
      </label>

      <ErrorMessage message={error} />

      <div className="form-actions">
        <button type="button" onClick={onCancel} disabled={saving}>Cancel</button>
        <button type="submit" className="primary" disabled={saving}>
          {saving ? "Saving…" : "Save dish"}
        </button>
      </div>
    </form>
  );
}
