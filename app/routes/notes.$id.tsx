import { Form, Link, redirect } from "react-router";
import { getNote, deleteNote } from "../data/notes.server";
import type { Route } from "./+types/notes.$id";

export function meta({ loaderData }: Route.MetaArgs) {
  return [{ title: loaderData?.note ? loaderData.note.title : "Note" }];
}

export async function loader({ params }: Route.LoaderArgs) {
  const note = getNote(params.id);
  if (!note) {
    throw new Response("Not Found", { status: 404 });
  }
  return { note };
}

export async function action({ request, params }: Route.ActionArgs) {
  const formData = await request.formData();
  if (formData.get("intent") === "delete") {
    deleteNote(params.id);
    return redirect("/");
  }
  return null;
}

export default function NoteDetail({ loaderData }: Route.ComponentProps) {
  const { note } = loaderData;

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <Link
          to="/"
          className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
        >
          ← Back to notes
        </Link>
        <Form method="post">
          <input type="hidden" name="intent" value="delete" />
          <button
            type="submit"
            className="px-3 py-1.5 text-sm text-red-600 dark:text-red-400 border border-red-300 dark:border-red-700 rounded hover:bg-red-50 dark:hover:bg-red-950"
          >
            Delete
          </button>
        </Form>
      </div>

      <article>
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          {note.title}
        </h1>
        <div className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
          {note.body || "(No content)"}
        </div>
      </article>
    </main>
  );
}
