import { Form, Link, redirect } from "react-router";
import { createNote } from "../data/notes.server";
import type { Route } from "./+types/notes.new";

export function meta({}: Route.MetaArgs) {
  return [{ title: "New note" }];
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const title = (formData.get("title") as string) ?? "";
  const body = (formData.get("body") as string) ?? "";
  const note = createNote({ title, body });
  return redirect(`/notes/${note.id}`);
}

export default function NotesNew() {
  return (
    <main className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
        New note
      </h1>

      <Form method="post" className="space-y-4">
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
          >
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
            placeholder="Note title"
          />
        </div>
        <div>
          <label
            htmlFor="body"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
          >
            Body
          </label>
          <textarea
            id="body"
            name="body"
            rows={6}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
            placeholder="Note content..."
          />
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium"
          >
            Create
          </button>
          <Link
            to="/"
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 font-medium inline-block"
          >
            Cancel
          </Link>
        </div>
      </Form>
    </main>
  );
}
