
export default function NombreVisites({ nombre }) {
  const texte = nombre === 0
    ? 'Aucun pays visité'
    : nombre === 1
      ? '1 pays visité'
      : `${nombre} pays visités`

  return (
    <p className="nombre-visites" aria-live="polite">
      {texte}
    </p>
  )
}
