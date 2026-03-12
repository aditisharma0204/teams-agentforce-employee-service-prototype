export const byId = (id) => document.getElementById(id)

export const clearElement = (el) => {
  if (!el) return
  el.innerHTML = ""
}

export const escapeHtml = (value) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")

export const isEnterOrSpace = (event) => event.key === "Enter" || event.key === " "

export const setHidden = (el, hidden) => {
  if (!el) return
  if (hidden) el.setAttribute("hidden", "")
  else el.removeAttribute("hidden")
}

