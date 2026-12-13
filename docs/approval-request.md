# ApprovalRequest

Asks the user to approve an agent action before it runs.

## Design decisions
- **Show the exact arguments.** `details` renders what the agent will actually run. Approval means nothing if the user can't see the action.
- **Risk is explicit.** A badge states low, medium or high risk, so the user can scale their attention.
- **Deny is as easy as Approve.** Both are one click, same size. No dark patterns that nudge toward yes.
- **The decision stays on screen.** After a choice, the buttons are replaced by a status line, so the history reads clearly.
- **Controlled.** The parent owns `status`. The component never decides on its own.

## Usage
```tsx
<ApprovalRequest
  title="Patch coupon logic"
  description="Edits production code to fix the stacking bug."
  toolName="edit_file"
  details={args}
  risk="high"
  status={status}
  onApprove={approve}
  onDeny={deny}
/>
```

## Props
| Prop | Type | Notes |
| - | - | - |
| `title` | `string` | What the agent wants to do. |
| `description` | `string` | Why, and what will happen. |
| `toolName` | `string` | Shown as code. |
| `details` | `ReactNode` | The exact arguments. |
| `risk` | `"low" \| "medium" \| "high"` | Default `medium`. |
| `status` | `"pending" \| "approved" \| "denied"` | Default `pending`. |
| `onApprove`, `onDeny` | `() => void` | Called on click. |
