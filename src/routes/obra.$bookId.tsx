import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/obra/$bookId")({
  component: () => <div>Página da obra (em construção)</div>,
});
