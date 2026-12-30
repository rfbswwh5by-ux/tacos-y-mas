import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { DragDropContext, Draggable, Droppable } from "@hello-pangea/dnd";
import { GripVertical, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { db } from "@/lib/db-client";
import AdminHeader from "@/components/admin/AdminHeader";
import MenuItemEditor from "@/components/admin/MenuItemEditor";
import { useEntityList } from "@/components/admin/useEntityList";
import { Switch } from "@/components/ui/switch";
import { MENU_CATEGORIES, TAG_META } from "@/lib/menuCategories";
import { money } from "@/data/site";

export const Route = createFileRoute("/_authed/admin/menu")({ component: AdminMenu });

function AdminMenu() {
  const { items, setItems, loading, reload } = useEntityList("MenuItem", {
    sort: "sort_order",
    limit: 500,
  });
  const [category, setCategory] = useState(MENU_CATEGORIES[0].id);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const visible = useMemo(
    () => items.filter((item) => item.category === category),
    [items, category],
  );

  const openNew = () => {
    setEditing(null);
    setEditorOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setEditorOpen(true);
  };

  const handleSave = async (payload) => {
    try {
      if (editing) {
        await db.entities.MenuItem.update(editing.id, payload);
        toast.success("Item updated");
      } else {
        await db.entities.MenuItem.create({
          ...payload,
          sort_order: visible.length,
        });
        toast.success("Item added");
      }
      await reload();
    } catch (err) {
      toast.error("That didn't save. Please try again.");
    }
  };

  const toggleField = async (item, field, value) => {
    setItems((prev) =>
      prev.map((entry) => (entry.id === item.id ? { ...entry, [field]: value } : entry)),
    );
    try {
      await db.entities.MenuItem.update(item.id, { [field]: value });
    } catch (err) {
      toast.error("That didn't save.");
      reload();
    }
  };

  const removeItem = async (item) => {
    if (!window.confirm(`Delete "${item.name}" from the menu?`)) return;
    try {
      await db.entities.MenuItem.delete(item.id);
      setItems((prev) => prev.filter((entry) => entry.id !== item.id));
      toast.success("Item deleted");
    } catch (err) {
      toast.error("That didn't delete.");
    }
  };

  const onDragEnd = async (result) => {
    if (!result.destination) return;
    const source = Array.from(visible);
    const [moved] = source.splice(result.source.index, 1);
    source.splice(result.destination.index, 0, moved);
    const withOrder = source.map((item, index) => ({ ...item, sort_order: index }));
    const orderMap = new Map(withOrder.map((item) => [item.id, item.sort_order]));
    setItems((prev) => prev.map((item) => (orderMap.has(item.id) ? { ...item, sort_order: orderMap.get(item.id) } : item)));

    try {
      await db.entities.MenuItem.bulkUpdate(
        withOrder.map((item) => ({ id: item.id, sort_order: item.sort_order })),
      );
    } catch (err) {
      toast.error("The new order didn't save.");
      reload();
    }
  };

  return (
    <div>
      <AdminHeader
        title="Menu"
        description="Edit any item, price or description. Drag the handle to reorder. Sold-out items stay on the menu but are marked unavailable."
        action={
          <button type="button" onClick={openNew} className="btn btn-solid !py-2.5 !text-[0.6rem]">
            <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Add item
          </button>
        }
      />

      <div className="no-scrollbar -mx-1 mb-5 flex gap-1 overflow-x-auto px-1 pb-1">
        {MENU_CATEGORIES.map((entry) => {
          const count = items.filter((item) => item.category === entry.id).length;
          return (
            <button
              key={entry.id}
              type="button"
              onClick={() => setCategory(entry.id)}
              className={`shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-[0.6rem] font-bold uppercase tracking-[0.1em] transition-colors ${
                category === entry.id
                  ? "bg-ink text-cream"
                  : "border border-border text-ink-soft hover:bg-muted"
              }`}
            >
              {entry.label} <span className="opacity-50">{count}</span>
            </button>
          );
        })}
      </div>

      {loading ? (
        <p className="py-12 text-center text-sm text-muted-foreground">Loading menu…</p>
      ) : visible.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border py-14 text-center">
          <p className="text-sm text-muted-foreground">Nothing in this category yet.</p>
          <button type="button" onClick={openNew} className="btn btn-solid mt-5 !py-2.5 !text-[0.6rem]">
            Add the first item
          </button>
        </div>
      ) : (
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="menu-items">
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="space-y-2"
              >
                {visible.map((item, index) => (
                  <Draggable key={item.id} draggableId={item.id} index={index}>
                    {(dragProvided) => (
                      <div
                        ref={dragProvided.innerRef}
                        {...dragProvided.draggableProps}
                        className="rounded-xl border border-border/70 bg-card p-3"
                      >
                        <div className="flex items-start gap-2">
                          <span
                            {...dragProvided.dragHandleProps}
                            className="mt-1 cursor-grab text-muted-foreground active:cursor-grabbing"
                            aria-label="Reorder item"
                          >
                            <GripVertical className="h-4 w-4" aria-hidden="true" />
                          </span>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-3">
                              <p
                                className={`truncate text-sm font-semibold ${
                                  item.hidden ? "text-muted-foreground line-through" : "text-foreground"
                                }`}
                              >
                                {item.name}
                              </p>
                              <p className="shrink-0 font-display text-sm text-chile">
                                {item.price_label || money(item.price) || "—"}
                              </p>
                            </div>
                            {item.description && (
                              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                                {item.description}
                              </p>
                            )}
                            <div className="mt-2 flex flex-wrap items-center gap-1.5">
                              {(item.meat_options || []).length > 0 && (
                                <span className="rounded-full bg-muted px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-[0.1em] text-muted-foreground">
                                  {item.meat_options.length} options
                                </span>
                              )}
                              {(item.tags || []).map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full bg-muted px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-[0.1em] text-muted-foreground"
                                >
                                  {TAG_META[tag]?.label || tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-1">
                            <div className="flex flex-col items-center gap-1 px-1">
                              <Switch
                                checked={Boolean(item.sold_out)}
                                onCheckedChange={(value) => toggleField(item, "sold_out", value)}
                                aria-label={`Mark ${item.name} sold out`}
                              />
                              <span className="text-[0.45rem] font-bold uppercase tracking-[0.1em] text-muted-foreground">
                                Out
                              </span>
                            </div>
                            <div className="flex flex-col items-center gap-1 px-1">
                              <Switch
                                checked={Boolean(item.hidden)}
                                onCheckedChange={(value) => toggleField(item, "hidden", value)}
                                aria-label={`Hide ${item.name}`}
                              />
                              <span className="text-[0.45rem] font-bold uppercase tracking-[0.1em] text-muted-foreground">
                                Hide
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => openEdit(item)}
                              aria-label={`Edit ${item.name}`}
                              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-ink-soft hover:border-foreground/30 hover:text-foreground"
                            >
                              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeItem(item)}
                              aria-label={`Delete ${item.name}`}
                              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground hover:border-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      )}

      <MenuItemEditor
        open={editorOpen}
        onOpenChange={setEditorOpen}
        item={editing}
        defaultCategory={category}
        onSave={handleSave}
      />
    </div>
  );
}