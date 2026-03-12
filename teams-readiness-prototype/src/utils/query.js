export const parseQuery = () => {
  const params = new URLSearchParams(window.location.search)
  const flow = params.get("flow") || ""
  const view = params.get("view") || ""
  const step = params.get("step") || ""
  const panel = params.get("panel") || ""
  const actionId = params.get("actionId") || ""

  return { flow, view, step, panel, actionId }
}

export const buildUrl = ({ flow, view, step, cacheBust }) => {
  const url = new URL(window.location.href)
  const params = url.searchParams

  if (flow) params.set("flow", flow)
  else params.delete("flow")

  if (view) params.set("view", view)
  else params.delete("view")

  if (step) params.set("step", step)
  else params.delete("step")

  if (cacheBust) params.set("v", String(Date.now()))

  url.search = params.toString()
  return url.toString()
}

export const normalizeText = (value) => String(value || "").trim().replace(/\s+/g, " ").toLowerCase()

