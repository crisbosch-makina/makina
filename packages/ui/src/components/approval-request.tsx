import * as React from "react"

import { cn } from "../lib/utils"
import { Badge } from "./badge"
import { Button } from "./button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./card"

type ApprovalStatus = "pending" | "approved" | "denied"
type ApprovalRisk = "low" | "medium" | "high"

type ApprovalRequestProps = Omit<React.ComponentProps<typeof Card>, "title"> & {
  /** What the agent wants to do, in plain language. */
  title: string
  /** Why it needs to, and what will happen. */
  description?: string
  /** The tool or action name, shown as code. */
  toolName?: string
  /** The exact arguments the agent will run with. Show them, never hide them. */
  details?: React.ReactNode
  risk?: ApprovalRisk
  status?: ApprovalStatus
  onApprove?: () => void
  onDeny?: () => void
}

const riskBadge: Record<ApprovalRisk, { label: string; variant: "secondary" | "outline" | "destructive" }> = {
  low: { label: "Low risk", variant: "secondary" },
  medium: { label: "Medium risk", variant: "outline" },
  high: { label: "High risk", variant: "destructive" },
}

const statusText: Record<Exclude<ApprovalStatus, "pending">, string> = {
  approved: "Approved. The agent is continuing.",
  denied: "Denied. The agent will not run this action.",
}

function ApprovalRequest({
  title,
  description,
  toolName,
  details,
  risk = "medium",
  status = "pending",
  onApprove,
  onDeny,
  className,
  ...props
}: ApprovalRequestProps) {
  const pending = status === "pending"
  const badge = riskBadge[risk]

  return (
    <Card
      data-slot="approval-request"
      data-status={status}
      role="group"
      aria-label={`Approval needed: ${title}`}
      className={cn("gap-4", !pending && "opacity-80", className)}
      {...props}
    >
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <CardTitle>{title}</CardTitle>
          <Badge variant={badge.variant}>{badge.label}</Badge>
        </div>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>

      {(toolName || details) && (
        <CardContent className="flex flex-col gap-2">
          {toolName && (
            <code className="w-fit rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
              {toolName}
            </code>
          )}
          {details && (
            <pre className="overflow-x-auto rounded-md bg-muted p-3 text-xs">{details}</pre>
          )}
        </CardContent>
      )}

      <CardFooter className="gap-2">
        {pending ? (
          <>
            <Button onClick={onApprove}>Approve</Button>
            <Button variant="outline" onClick={onDeny}>
              Deny
            </Button>
          </>
        ) : (
          <p aria-live="polite" className="text-sm text-muted-foreground">
            {statusText[status]}
          </p>
        )}
      </CardFooter>
    </Card>
  )
}

export { ApprovalRequest }
export type { ApprovalRequestProps, ApprovalStatus, ApprovalRisk }
