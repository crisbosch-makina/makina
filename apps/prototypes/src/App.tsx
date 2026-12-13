import { Button } from "@makina/ui/components/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@makina/ui/components/card"
import { Input } from "@makina/ui/components/input"

export function App() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md items-center p-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Makina</CardTitle>
          <CardDescription>Prototype sandbox. Built only from @makina/ui.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <Input placeholder="Ask the agent anything" />
          <Button>Send</Button>
        </CardContent>
      </Card>
    </main>
  )
}
