import { Trash2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Todo, Priority } from "@/types/todo";

const priorityConfig: Record<
  Priority,
  { label: string; className: string }
> = {
  high: { label: "High", className: "bg-red-100 text-red-700 border-red-200" },
  medium: {
    label: "Medium",
    className: "bg-amber-100 text-amber-700 border-amber-200",
  },
  low: {
    label: "Low",
    className: "bg-emerald-100 text-emerald-700 border-emerald-200",
  },
};

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const { label, className } = priorityConfig[todo.priority];

  return (
    <div
      className={cn(
        "group flex items-center gap-3 rounded-lg border bg-card px-4 py-3 shadow-sm transition-opacity",
        todo.completed && "opacity-60"
      )}
    >
      <Checkbox
        id={todo.id}
        checked={todo.completed}
        onCheckedChange={() => onToggle(todo.id)}
      />
      <label
        htmlFor={todo.id}
        className={cn(
          "flex-1 cursor-pointer text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
          todo.completed && "line-through text-muted-foreground"
        )}
      >
        {todo.text}
      </label>
      <Badge variant="outline" className={cn("text-xs", className)}>
        {label}
      </Badge>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 opacity-0 transition-opacity group-hover:opacity-100 hover:bg-destructive/10 hover:text-destructive"
        onClick={() => onDelete(todo.id)}
        aria-label="Delete todo"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
