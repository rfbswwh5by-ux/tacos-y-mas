import MenuItemCard from "./MenuItemCard";

export default function MenuSearchResults({ query, results }) {
  return (
    <section>
      <div className="mb-6 border-b border-border pb-4">
        <h2 className="text-2xl text-foreground">
          {results.length} {results.length === 1 ? "result" : "results"}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">Matching &ldquo;{query}&rdquo;</p>
      </div>

      {results.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
          <p className="font-display text-xl text-foreground">Nothing matched that</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Try &ldquo;birria&rdquo;, &ldquo;shrimp&rdquo;, &ldquo;torta&rdquo; or &ldquo;breakfast&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {results.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}