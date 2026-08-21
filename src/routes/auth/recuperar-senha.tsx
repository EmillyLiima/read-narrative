import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/auth/recuperar-senha')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/auth/recuperar-senha"!</div>
}
