
export default function BoutonVisite({
  estVisite,
  onClick
}) {
  return (
    <button
      type="button"
      className="bouton-principal"
      onClick={onClick}
    >
      {estVisite
        ? 'Retirer de mes visites'
        : 'Marquer comme visité'}
    </button>
  )
}
