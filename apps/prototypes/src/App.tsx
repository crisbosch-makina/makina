import * as React from "react"

import { ApprovalRequest, type ApprovalStatus } from "@makina/ui/components/approval-request"
import { Button } from "@makina/ui/components/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@makina/ui/components/card"
import { StreamingResponse } from "@makina/ui/components/streaming-response"

const FULL_TEXT =
  "I found 3 failing tests in the checkout flow. Two are caused by an outdated mock, and one is a real bug in the coupon logic. I can fix the mocks now, but patching the coupon logic changes production code, so I need your approval first."

function useSimulatedStream(full: string) {
  const [text, setText] = React.useState("")
  const [isStreaming, setIsStreaming] = React.useState(false)
  const timer = React.useRef<number | null>(null)

  const stop = React.useCallback(() => {
    if (timer.current) window.clearInterval(timer.current)
    timer.current = null
    setIsStreaming(false)
  }, [])

  const start = React.useCallback(() => {
    stop()
    setText("")
    setIsStreaming(true)
    window.setTimeout(() => {
      let i = 0
      timer.current = window.setInterval(() => {
        i += 3
        setText(full.slice(0, i))
        if (i >= full.length) stop()
      }, 30)
    }, 600)
  }, [full, stop])

  React.useEffect(() => stop, [stop])
  return { text, isStreaming, start, stop }
}

export function App() {
  const { text, isStreaming, start, stop } = useSimulatedStream(FULL_TEXT)
  const [status, setStatus] = React.useState<ApprovalStatus>("pending")

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col gap-6 p-6">
      <Card>
        <CardHeader>
          <CardTitle>Streaming response</CardTitle>
          <CardDescription>Text arrives in chunks, with a stop control.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <StreamingResponse text={text} isStreaming={isStreaming} onStop={stop} />
          <div>
            <Button variant="secondary" size="sm" onClick={start} disabled={isStreaming}>
              {text ? "Replay" : "Start stream"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <ApprovalRequest
        title="Patch coupon logic"
        description="Edits production code in src/checkout/coupon.ts to fix the stacking bug."
        toolName="edit_file"
        details={'path: "src/checkout/coupon.ts"\nchange: "cap stacked discounts at 100%"'}
        risk="high"
        status={status}
        onApprove={() => setStatus("approved")}
        onDeny={() => setStatus("denied")}
      />
      {status !== "pending" && (
        <div>
          <Button variant="ghost" size="sm" onClick={() => setStatus("pending")}>
            Reset demo
          </Button>
        </div>
      )}
    </main>
  )
}
