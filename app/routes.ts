import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/notes._index.tsx"),
  route("notes/new", "routes/notes.new.tsx"),
  route("notes/:id", "routes/notes.$id.tsx"),
] satisfies RouteConfig;
