import { escapeHtml } from "../utils/dom.js"
import { renderAttachment } from "./attachments.js"

export const renderMessage = ({ step, handleBehavior }) => {
  const row = document.createElement("div")
  row.className = step.role === "user" ? "msgRow msgRow--user" : "msgRow"

  if (step.role === "user") {
    const bubble = document.createElement("div")
    bubble.className = "myMsg"
    bubble.innerHTML = `<div class="myMsg__text">${escapeHtml(step.text)}</div>`
    row.appendChild(bubble)
    return row
  }

  const msg = document.createElement("div")
  msg.className = "msgAgent"

  const avatar = document.createElement("div")
  avatar.className = "agentAvatar"
  avatar.innerHTML = `
    <div class="agentAvatar__icon" title="Employee Agent">
      <img alt="" src="./assets/figma/it_service_management.svg" />
    </div>
    <img class="agentAvatar__presence" alt="" src="./assets/figma/presence_medium.svg" />
  `

  const bubble = document.createElement("div")
  bubble.className = "bubble"
  bubble.innerHTML = `<div class="bubble__text">${escapeHtml(step.text)}</div>`

  if (Array.isArray(step.attachments) && step.attachments.length) {
    step.attachments.forEach((a) => {
      const node = renderAttachment(a)
      if (!node) return
      bubble.appendChild(node)
    })
  }

  msg.appendChild(avatar)
  msg.appendChild(bubble)
  row.appendChild(msg)
  return row
}

