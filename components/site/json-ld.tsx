/**
 * Renders a JSON-LD block. The payload is static site data built in this
 * project (never user input), so it is safe to inline; `<` is escaped so the
 * JSON cannot terminate the script element.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
