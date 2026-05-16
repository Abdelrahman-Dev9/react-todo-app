import { CheckSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { AddTodoForm } from "@/components/AddTodoForm";
import { TodoItem } from "@/components/TodoItem";
import { useTodos } from "@/hooks/useTodos";
import type { FilterStatus } from "@/types/todo";

const filters: { value: FilterStatus; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
];

export default function App() {
  const {
    todos,
    filter,
    setFilter,
    counts,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
  } = useTodos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="mx-auto w-full max-w-lg space-y-6">
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow">
            <CheckSquare className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            My Todos
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {counts.active} task{counts.active !== 1 ? "s" : ""} remaining
          </p>
        </div>

        {/* Add form */}
        <div className="rounded-xl border bg-card p-4 shadow-sm">
          <AddTodoForm onAdd={addTodo} />
        </div>

        {/* Filters + list */}
        <div className="rounded-xl border bg-card shadow-sm">
          {/* Filter bar */}
          <div className="flex items-center gap-1 p-2">
            {filters.map(({ value, label }) => (
              <Button
                key={value}
                variant={filter === value ? "default" : "ghost"}
                size="sm"
                className="flex-1"
                onClick={() => setFilter(value)}
              >
                {label}
                <span className="ml-1.5 rounded-full bg-current/10 px-1.5 py-0.5 text-xs tabular-nums">
                  {counts[value]}
                </span>
              </Button>
            ))}
          </div>

          <Separator />

          {/* Todo list */}
          <div className="space-y-2 p-3">
            {todos.length === 0 ? (
              <div className="py-10 text-center text-sm text-muted-foreground">
                {filter === "completed"
                  ? "No completed tasks yet."
                  : filter === "active"
                  ? "All tasks are done!"
                  : "No tasks yet. Add one above!"}
              </div>
            ) : (
              todos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                />
              ))
            )}
          </div>

          {/* Footer */}
          {counts.completed > 0 && (
            <>
              <Separator />
              <div className="flex justify-end p-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-destructive"
                  onClick={clearCompleted}
                >
                  Clear completed ({counts.completed})
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
