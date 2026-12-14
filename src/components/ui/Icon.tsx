/**
 * One symbol out of /icons/sprite.svg. `i-*` are integrations, `l-*` are AI
 * assistants. The sprite is external so the paths are cached once instead of
 * being inlined into every prerendered locale.
 */
export function Icon({
  id,
  className,
  viewBox,
}: {
  id: string;
  className?: string;
  viewBox?: string;
}) {
  return (
    <svg className={className} viewBox={viewBox} aria-hidden="true" focusable="false">
      <use href={`/icons/sprite.svg#${id}`} />
    </svg>
  );
}
