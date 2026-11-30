import { REGIONS } from "../utils/country";
import "./SearchFilters.css";

/**
 * Formulaire contrôlé : recherche par nom + filtre par région.
 * L'état vit dans la page Explorer (props value / onChange).
 */
export default function SearchFilters({ search, onSearchChange, region, onRegionChange, onReset }) {
  return (
    <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
      <div className="filters__field">
        <label htmlFor="search">Nom du pays</label>
        <input
          id="search"
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="France, Japon, Brazil…"
        />
      </div>

      <div className="filters__field">
        <label htmlFor="region">Région</label>
        <select id="region" value={region} onChange={(e) => onRegionChange(e.target.value)}>
          <option value="">Toutes les régions</option>
          {REGIONS.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </div>

      <button type="button" className="filters__reset" onClick={onReset}>
        Réinitialiser
      </button>
    </form>
  );
}
