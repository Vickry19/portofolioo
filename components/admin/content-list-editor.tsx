'use client';

import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export interface CollectionField<T> {
  name: string;
  label: string;
  multiline?: boolean;
  getValue: (item: T) => string;
  setValue: (item: T, value: string) => T;
}

interface ContentListEditorProps<T> {
  title: string;
  items: T[];
  fields: CollectionField<T>[];
  createItem: () => T;
  itemLabel: (item: T, index: number) => string;
  onChange: (items: T[]) => void;
}

export function ContentListEditor<T>({
  title,
  items,
  fields,
  createItem,
  itemLabel,
  onChange,
}: ContentListEditorProps<T>) {
  const updateItem = (index: number, field: CollectionField<T>, value: string) => {
    onChange(items.map((item, itemIndex) => (
      itemIndex === index ? field.setValue(item, value) : item
    )));
  };

  const moveItem = (index: number, offset: number) => {
    const destination = index + offset;
    if (destination < 0 || destination >= items.length) return;

    const updatedItems = [...items];
    [updatedItems[index], updatedItems[destination]] = [updatedItems[destination], updatedItems[index]];
    onChange(updatedItems);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">{title}</h2>
        <Button type="button" onClick={() => onChange([...items, createItem()])}>
          <Plus className="mr-2 h-4 w-4" />
          Tambah
        </Button>
      </div>

      {items.length === 0 && (
        <Card className="p-8 text-center text-[#64748b]">
          Belum ada konten. Tekan Tambah untuk membuat item pertama.
        </Card>
      )}

      {items.map((item, index) => (
        <Card key={`${title}-${index}`} className="space-y-4 p-5">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-semibold">{itemLabel(item, index)}</h3>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={`Pindahkan ${itemLabel(item, index)} ke atas`}
                disabled={index === 0}
                onClick={() => moveItem(index, -1)}
              >
                <ArrowUp className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={`Pindahkan ${itemLabel(item, index)} ke bawah`}
                disabled={index === items.length - 1}
                onClick={() => moveItem(index, 1)}
              >
                <ArrowDown className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="destructive"
                size="icon"
                aria-label={`Hapus ${itemLabel(item, index)}`}
                onClick={() => onChange(items.filter((_, itemIndex) => itemIndex !== index))}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {fields.map((field) => (
              <label key={field.name} className={`space-y-1 text-sm ${field.multiline ? 'md:col-span-2' : ''}`}>
                <span className="font-medium">{field.label}</span>
                {field.multiline ? (
                  <textarea
                    value={field.getValue(item)}
                    onChange={(event) => updateItem(index, field, event.target.value)}
                    rows={4}
                    className="w-full rounded-lg border border-[#cbd5e1] bg-white p-3 text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                  />
                ) : (
                  <input
                    value={field.getValue(item)}
                    onChange={(event) => updateItem(index, field, event.target.value)}
                    className="w-full rounded-lg border border-[#cbd5e1] bg-white p-3 text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                  />
                )}
              </label>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}
