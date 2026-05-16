import { useState, useCallback } from "react";
import type { Todo, Priority, FilterStatus } from "@/types/todo";

const STORAGE_KEY = "todos";

function loadTodos(): Todo[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored) as Todo[];
    return parsed.map((t) => ({ ...t, createdAt: new Date(t.createdAt) }));
  } catch {
    return [];
  }
}

function saveTodos(todos: Todo[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);
  const [filter, setFilter] = useState<FilterStatus>("all");

  const updateAndSave = useCallback((updater: (prev: Todo[]) => Todo[]) => {
    setTodos((prev) => {
      const next = updater(prev);
      saveTodos(next);
      return next;
    });
  }, []);

  const addTodo = useCallback(
    (text: string, priority: Priority) => {
      const todo: Todo = {
        id: crypto.randomUUID(),
        text: text.trim(),
        completed: false,
        priority,
        createdAt: new Date(),
      };
      updateAndSave((prev) => [todo, ...prev]);
    },
    [updateAndSave]
  );

  const toggleTodo = useCallback(
    (id: string) => {
      updateAndSave((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
      );
    },
    [updateAndSave]
  );

  const deleteTodo = useCallback(
    (id: string) => {
      updateAndSave((prev) => prev.filter((t) => t.id !== id));
    },
    [updateAndSave]
  );

  const clearCompleted = useCallback(() => {
    updateAndSave((prev) => prev.filter((t) => !t.completed));
  }, [updateAndSave]);

  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const counts = {
    all: todos.length,
    active: todos.filter((t) => !t.completed).length,
    completed: todos.filter((t) => t.completed).length,
  };

  return {
    todos: filteredTodos,
    filter,
    setFilter,
    counts,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
  };
}
