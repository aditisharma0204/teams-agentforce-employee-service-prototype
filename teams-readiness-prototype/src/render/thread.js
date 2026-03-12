import { clearElement } from "../utils/dom.js"
import { renderMessage } from "./message.js"

const indexById = (steps) => {
  const map = new Map()
  steps.forEach((s) => map.set(s.id, s))
  return map
}

const buildHistory = ({ steps, currentStepId }) => {
  if (!steps.length) return []
  if (!currentStepId) return [steps[0]]

  const idx = steps.findIndex((s) => s.id === currentStepId)
  if (idx === -1) return [steps[0]]

  return steps.slice(0, idx + 1)
}

const applyPendingUserMessage = ({ history, pendingUserText }) => {
  if (!pendingUserText) return history
  if (!history.length) return history

  const userIdx = [...history].reverse().findIndex((s) => s.role === "user")
  if (userIdx !== -1) {
    const idx = history.length - 1 - userIdx
    const next = [...history]
    next[idx] = { ...next[idx], text: pendingUserText }
    return next
  }

  return [{ id: "__user__", role: "user", text: pendingUserText, attachments: [], chips: [], actions: [], next: null }, ...history]
}

export const renderThread = ({ threadEl, flow, currentStepId, pendingUserText, handleBehavior }) => {
  if (!threadEl) return

  clearElement(threadEl)

  const inner = document.createElement("div")
  inner.className = "thread__inner"

  const history = applyPendingUserMessage({ history: buildHistory({ steps: flow.steps, currentStepId }), pendingUserText })
  history.forEach((step) => inner.appendChild(renderMessage({ step, handleBehavior })))

  threadEl.appendChild(inner)
  threadEl.scrollTop = threadEl.scrollHeight

  return { stepIndex: indexById(flow.steps), history }
}

