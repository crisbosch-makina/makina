# StreamingResponse

Shows model output as it arrives, with a caret while streaming and an optional stop control.

## Design decisions
- **Presentational only.** The component renders `text` and `isStreaming`. It owns no network code, so it works with any provider or transport.
- **Waiting state is distinct from streaming.** Before the first chunk it shows a placeholder, so the user knows the request landed.
- **Always stoppable.** Pass `onStop` and a Stop control appears while streaming. Users should never have to wait out a long answer.
- **Accessible.** `aria-live="polite"` and `aria-busy` let screen readers follow the stream without re-reading earlier text.

## Usage
```tsx
<StreamingResponse text={text} isStreaming={isStreaming} onStop={cancel} />
```

## Props
| Prop | Type | Notes |
| - | - | - |
| `text` | `string` | Output so far. Append chunks as they arrive. |
| `isStreaming` | `boolean` | True until the model finishes. |
| `placeholder` | `string` | Shown before the first chunk. Default "Thinking…". |
| `onStop` | `() => void` | Optional. Shows a Stop control while streaming. |
