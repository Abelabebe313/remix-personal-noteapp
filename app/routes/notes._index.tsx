import { Link } from "react-router";
import { getNotes } from "../data/notes.server";
import type { Route } from "./+types/notes._index";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Notes" }];
}

export async function loader() {
  const notes = getNotes();
  return { notes };
}

export default function NotesIndex({ loaderData }: Route.ComponentProps) {
  const { notes } = loaderData;

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
          Notes
        </h1>
        <Link
          to="/notes/new"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-medium"
        >
          New note
        </Link>
      </div>

      {notes.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-400">No notes yet.</p>
      ) : (
        <ul className="space-y-2">
          {notes.map((note) => (
            <li key={note.id}>
              <Link
                to={`/notes/${note.id}`}
                className="block p-4 rounded border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-900 dark:text-gray-100"
              >
                <span className="font-medium">{note.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
