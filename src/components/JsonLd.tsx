/**
 * Renders a JSON-LD structured-data block.
 *
 * The payload is always built from our own typed data files in /src/data, never
 * from user input, so serialising it directly is safe.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
