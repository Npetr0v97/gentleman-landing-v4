interface BasicTextProps {
  highlightString?: string;
  additionalString?: string;
}

export default function BasicText({
  highlightString,
  additionalString,
}: BasicTextProps) {
  return (
    <>
      {highlightString && (
        <span className="text-typo-active">{highlightString}</span>
      )}
      {additionalString && (
        <span className="text-typo-sec"> {additionalString}</span>
      )}
    </>
  );
}
