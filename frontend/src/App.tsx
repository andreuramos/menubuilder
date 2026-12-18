import {useEffect, useState} from "react";
import {DishesView} from "./views/DishesView";
import {GroceriesView} from "./views/GroceriesView";
import {MenuView} from "./views/MenuView";

const TABS = [
  {id: "menu", label: "Menu"},
  {id: "groceries", label: "Groceries"},
  {id: "dishes", label: "Dishes"},
] as const;

type TabId = (typeof TABS)[number]["id"];

function tabFromHash(): TabId {
  const hash = window.location.hash.replace("#", "");
  return TABS.find((tab) => tab.id === hash)?.id ?? "menu";
}

export function App() {
  const [tab, setTab] = useState<TabId>(tabFromHash);

  useEffect(() => {
    const onHashChange = () => setTab(tabFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Menubuilder</h1>
        <nav className="tabs" aria-label="Sections">
          {TABS.map(({id, label}) => (
            <a key={id} href={`#${id}`} className="tab" aria-current={tab === id ? "page" : undefined}>
              {label}
            </a>
          ))}
        </nav>
      </header>
      <main>
        {tab === "menu" && <MenuView />}
        {tab === "groceries" && <GroceriesView />}
        {tab === "dishes" && <DishesView />}
      </main>
    </div>
  );
}
