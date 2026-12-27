/** Rend une chaîne contenant uniquement des <b>…</b> sans injecter de HTML brut. */
export function RichText({ html }: { html: string }) {
  return (
    <>
      {html
        .split(/(<b>.*?<\/b>)/g)
        .map((part, i) => (part.startsWith("<b>") ? <b key={i}>{part.slice(3, -4)}</b> : part))}
    </>
  );
}
