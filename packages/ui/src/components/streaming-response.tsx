import * as React from "react"

import { cn } from "../lib/utils"
import { Button } from "./button"

type StreamingResponseProps = React.ComponentProps<"div"> & {
  /** Text received so far. Append to it as chunks arrive. */
  text: string
  /** True while the model is still producing output. */
  isStreaming: boolean
  /** Shown while waiting for the first chunk. */
  placeholder?: string
  /** If provided, a Stop control is shown while streaming. */
  onStop?: () => void
}

function StreamingResponse({
  text,
  isStreaming,
  placeholder = "Thinking…",
  onStop,
  className,
  ...props
}: StreamingResponseProps) {
  const waiting = isStreaming && text.length === 0

  return (
    <div
      data-slot="streaming-response"
      data-state={isStreaming ? "streaming" : "complete"}
      className={cn("flex flex-col gap-2", className)}
      {...props}
    >
      {/* aria-live lets screen readers follow the stream without re-reading it */}
      <p
        aria-live="polite"
        aria-busy={isStreaming}
        className="whitespace-pre-wrap text-sm leading-relaxed"
      >
        {waiting ? (
          <span className="text-muted-foreground">{placeholder}</span>
        ) : (
          text
        )}
        {isStreaming && (
          <span
            aria-hidden
            className="ml-0.5 inline-block h-4 w-1.5 translate-y-0.5 animate-pulse rounded-sm bg-foreground"
          />
        )}
      </p>
      {isStreaming && onStop && (
        <div>
          <Button variant="outline" size="sm" onClick={onStop}>
            Stop generating
          </Button>
        </div>
      )}
    </div>
  )
}

export { StreamingResponse }
export type { StreamingResponseProps }
