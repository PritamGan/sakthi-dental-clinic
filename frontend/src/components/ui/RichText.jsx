// Renders a string with **bold** markers as JSX.
// Example: "we use **lasers** here" -> we use <strong>lasers</strong> here
export default function RichText({ text, as: Tag = 'span', className = '' }) {
  const parts = String(text).split(/\*\*(.+?)\*\*/g); // odd indexes are the bold parts

  return (
    <Tag className={className}>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index} className="font-semibold text-ink">
            {part}
          </strong>
        ) : (
          part
        )
      )}
    </Tag>
  );
}
