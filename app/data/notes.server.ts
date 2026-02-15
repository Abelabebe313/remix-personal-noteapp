import type { Note } from "../types/note";

const notes: Note[] = [];
let nextId = 1;

function generateId(): string {
  return String(nextId++);
}

export function getNotes(): Note[] {
  return [...notes];
}

export function getNote(id: string): Note | undefined {
  return notes.find((n) => n.id === id);
}

export function createNote({
  title,
  body,
}: {
  title: string;
  body: string;
}): Note {
  const note: Note = {
    id: generateId(),
    title: title.trim() || "Untitled",
    body: body.trim(),
    createdAt: new Date().toISOString(),
  };
  notes.push(note);
  return note;
}

export function deleteNote(id: string): boolean {
  const index = notes.findIndex((n) => n.id === id);
  if (index === -1) return false;
  notes.splice(index, 1);
  return true;
}
