import { useMemo, useState } from "react";
import useFetch from "../hooks/useFetch";
import { ALL_COUNTRIES_URL } from "../api/countries";
import { getDisplayName, isCountry, normalize } from "../utils/country";
import SearchFilters from "../components/SearchFilters";
import CountryGrid from "../components/CountryGrid";
import BoutonVisite from "../components/BoutonVisite.jsx";
import "./Explorer.css";

export default function Explorer({ codesVisites = [], basculerVisite }) {
  const { data, loading, error } = useFetch(ALL_COUNTRIES_URL);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");

  // Liste triée A→Z, calculée une seule fois après le chargement
  const countries = useMemo(
    () =>
      Array.isArray(data)
        ? data.filter(isCountry).sort((a, b) =>
            getDisplayName(a).localeCompare(getDisplayName(b), "fr")
          )
        : [],
    [data]
  );
  const catalogueInvalide = !loading && !error
    && (!Array.isArray(data) || (data.length > 0 && countries.length === 0));

  // Filtrage local : instantané, sans nouvel appel à l'API
  const results = useMemo(() => {
    const query = normalize(search);
    return countries.filter((country) => {
      const matchesRegion = !region || country.region === region;
      const matchesName =
        !query ||
        normalize(getDisplayName(country)).includes(query) ||
        normalize(country.name.common).includes(query);
      return matchesRegion && matchesName;
    });
  }, [countries, search, region]);

  const resetFilters = () => {
    setSearch("");
    setRegion("");
  };

  return (
    <section className="explorer">
      <h1>Explorer les pays</h1>

      <SearchFilters
        search={search}
        onSearchChange={setSearch}
        region={region}
        onRegionChange={setRegion}
        onReset={resetFilters}
      />

      {loading && <p role="status">Chargement des pays…</p>}

      {error && (
        <p role="alert" className="explorer__error">
          Impossible de charger les pays ({error}). Vérifiez votre connexion puis
          rechargez la page.
        </p>
      )}

      {catalogueInvalide && (
        <p role="alert" className="explorer__error">
          Le service des pays n’a pas renvoyé de liste valide. Rechargez la page
          pour réessayer.
        </p>
      )}

      {!loading && !error && !catalogueInvalide && (
        <>
          <p className="explorer__count" aria-live="polite">
            {results.length} pays trouvé{results.length > 1 ? "s" : ""}
          </p>
          <CountryGrid
            countries={results}
            renderAction={basculerVisite ? ({ cca3 }) => (
              <BoutonVisite
                estVisite={codesVisites.includes(cca3)}
                onClick={() => basculerVisite(cca3)}
              />
            ) : undefined}
            emptyMessage="Aucun pays ne correspond à votre recherche."
          />
        </>
      )}
    </section>
  );
}
