const FLOW_INDEX_PATH = "./flows/index.json"

export const loadFlowIndex = async () => {
  const res = await fetch(FLOW_INDEX_PATH, { cache: "no-store" })
  if (!res.ok) throw new Error(`Failed to load flow index (${res.status})`)
  const data = await res.json()
  const flows = Array.isArray(data?.flows) ? data.flows : []
  return flows
}

export const loadFlowById = async ({ flowId, validateFlow }) => {
  const list = await loadFlowIndex()
  const fallback = list[0]
  const match = list.find((f) => f?.id === flowId) || fallback
  if (!match?.path) throw new Error("No flows available")

  const res = await fetch(match.path, { cache: "no-store" })
  if (!res.ok) throw new Error(`Failed to load flow (${match.id})`)
  const flow = await res.json()

  validateFlow(flow)
  return { flow, flowMeta: match, allFlows: list }
}

