type Props = {
  number: string;
  label: string;
  description?: string;
};

export function ChapterAnchor({ number, label, description }: Props) {
  return (
    <div className="chapter-anchor">
      <div className="mono chapter-anchor__label">
        ( {number} / {label} )
      </div>
      {description && <div className="mono chapter-anchor__desc">{description}</div>}
    </div>
  );
}
