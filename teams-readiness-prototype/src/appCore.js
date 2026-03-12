import { loadFlowById } from "./flows/loader.js"
import { validateFlow } from "./flows/validate.js"
import { buildUrl, normalizeText, parseQuery } from "./utils/query.js"
import { byId, escapeHtml, setHidden } from "./utils/dom.js"
import { renderHome } from "./render/home.js"
import { renderThread } from "./render/thread.js"

const VIEW = {
  home: "home",
  thread: "thread"
}

const pickStepFromByIntent = ({ rule, inputText }) => {
  const normalized = normalizeText(inputText)
  if (!normalized) return rule.fallbackStepId

  const match = rule.intents.find((i) => normalized.includes(normalizeText(i.matchText)))
  return match?.nextStepId || rule.fallbackStepId
}

const pickNextStepId = ({ currentStep, inputText }) => {
  const rule = currentStep?.next
  if (!rule) return currentStep?.id || ""

  if (rule.type === "linear") return rule.nextStepId
  if (rule.type === "byIntent") return pickStepFromByIntent({ rule, inputText })

  return currentStep.id
}

const setActiveChatTitle = ({ text }) => {
  const el = byId("activeChatTitle")
  if (!el) return
  el.textContent = text
}

const matchTone = (matchPercent) => {
  if (matchPercent >= 80) return "good"
  if (matchPercent >= 70) return "mid"
  return "warn"
}

const buildPendingKey = ({ flowId }) => `pendingUserMessage:${flowId}`

const setPendingUserMessage = ({ flowId, text }) => {
  if (!text) return
  sessionStorage.setItem(buildPendingKey({ flowId }), text)
}

const consumePendingUserMessage = ({ flowId }) => {
  const key = buildPendingKey({ flowId })
  const value = sessionStorage.getItem(key) || ""
  if (value) sessionStorage.removeItem(key)
  return value
}

export const bootstrapApp = async () => {
  const homeEl = byId("home")
  const threadEl = byId("thread")
  const inputEl = byId("composerInput")
  const sendBtn = byId("sendBtn")
  const restartBtn = byId("restartBtn")
  const sidePanelEl = byId("sidePanel")
  const sidePanelTitleEl = byId("sidePanelTitle")
  const sidePanelBodyEl = byId("sidePanelBody")
  const sidePanelCloseBtn = byId("sidePanelClose")

  if (!homeEl || !threadEl || !inputEl || !sendBtn) return

  const route = parseQuery()
  const { flow, flowMeta, allFlows } = await loadFlowById({ flowId: route.flow, validateFlow })

  inputEl.value = ""

  const view = route.view === VIEW.thread ? VIEW.thread : VIEW.home
  const currentStepId = route.step || ""
  const panel = route.panel || ""
  const actionIdFromUrl = route.actionId || ""

  const handleNavigate = ({ nextView, nextStepId }) => {
    const url = buildUrl({
      flow: flow.id,
      view: nextView,
      step: nextStepId,
      cacheBust: false
    })
    window.location.assign(url)
  }

  const handleBehavior = (behavior, meta = {}) => {
    if (!behavior?.type) return

    if (behavior.type === "prefillComposer") {
      inputEl.value = behavior.text || ""
      inputEl.focus()
      return
    }

    if (behavior.type === "jumpToStep") {
      if (meta.userText) setPendingUserMessage({ flowId: flow.id, text: meta.userText })
      handleNavigate({ nextView: VIEW.thread, nextStepId: behavior.stepId })
      return
    }
  }

  const handleRestart = () => {
    const url = buildUrl({ flow: flow.id, view: VIEW.home, step: "", cacheBust: true })
    window.location.replace(url)
  }

  const hideSidePanel = () => {
    setHidden(sidePanelEl, true)
    if (sidePanelTitleEl) sidePanelTitleEl.textContent = "Role Details"
    if (sidePanelBodyEl) sidePanelBodyEl.innerHTML = ""
  }

  const findJobByActionId = ({ actionId }) => {
    const step = flow.steps.find((s) => s.id === currentStepId)
    if (!step) return null

    const jobCard = (step.attachments || []).find((a) => a.type === "jobRecommendationsCard")
    if (!jobCard || !Array.isArray(jobCard.jobs)) return null

    const match = jobCard.jobs.find((j) => Array.isArray(j.actions) && j.actions.some((a) => a.id === actionId))
    return match || null
  }

  const renderLearnings = (suggestedLearnings) => {
    if (!Array.isArray(suggestedLearnings) || !suggestedLearnings.length) return ""

    const cards = suggestedLearnings
      .slice(0, 2)
      .map(
        (c) => `
          <div class="learningCard" aria-label="${escapeHtml(c.title)}">
            <div class="learningCardLeft">
              <div class="learningMetaRow">
                <div class="learningTag">${escapeHtml(c.tag)}</div>
                <div class="learningDuration">${escapeHtml(c.duration)}</div>
              </div>
              <div class="learningTitle">${escapeHtml(c.title)}</div>
              <div class="learningFoot">
                <div>Due Date: <strong>${escapeHtml(c.dueDate)}</strong></div>
                <div>Status: <strong>${escapeHtml(c.status)}</strong></div>
              </div>
            </div>
            <div class="learningThumb" aria-hidden="true">
              <img alt="" src="${escapeHtml(c.thumbSrc)}" />
            </div>
          </div>
        `,
      )
      .join("")

    return `
      <div class="sidePanelLearningsHeader">
        <div class="sidePanelLearningsIcon" aria-hidden="true">
          <img alt="" src="./assets/figma/CSOD-icon-entity.svg" />
        </div>
        <div class="sidePanelLearningsTitles">
          <div class="sidePanelLearningsTitle">Suggested Learnings</div>
          <div class="sidePanelLearningsSubtitle">Powered by Cornerstone</div>
        </div>
      </div>
      <div class="learningCardRow">${cards}</div>
    `
  }

  const showRoleDetailsPanel = ({ actionId }) => {
    if (!sidePanelEl || !sidePanelTitleEl || !sidePanelBodyEl) return

    const job = findJobByActionId({ actionId })
    if (!job) return

    sidePanelTitleEl.textContent = "Role Details"
    const tone = matchTone(job.matchPercent)
    sidePanelBodyEl.innerHTML = `
      <h2 class="sidePanelH2">${escapeHtml(job.title)}</h2>
      <div class="sidePanelSubRow">
        <div class="sidePanelRoleName">${escapeHtml(job.title)}</div>
        <div class="matchPill matchPill--${tone}">${escapeHtml(String(job.matchPercent))}% Match</div>
      </div>
      <button class="sidePanelBtn" type="button" aria-label="Add learning path">Add learning path</button>

      <div class="sidePanelSection">
        <div class="sidePanelSection__title">Why this role matches your career goals</div>
        <div>${escapeHtml(job.whyFit)}</div>
      </div>

      <div class="sidePanelSection">
        <div class="sidePanelSection__title">Key Responsibilities</div>
        <ul class="sidePanelList">${(job.keyResponsibilities || []).map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
      </div>

      <div class="sidePanelSection">
        <div class="sidePanelSection__title">Skills to build next</div>
        <div>To improve your match for this role, you may want to develop:</div>
        <ul class="sidePanelList">${(job.skillsToBuildNext || []).map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
      </div>

      ${renderLearnings(job.suggestedLearnings)}
    `

    setHidden(sidePanelEl, false)
  }

  const render = () => {
    setActiveChatTitle({ text: flowMeta?.title || flow.title || "Chat" })
    hideSidePanel()

    if (view === VIEW.home) {
      setHidden(homeEl, false)
      setHidden(threadEl, true)
      renderHome({ homeEl, entry: flow.entry, handleBehavior })
      return
    }

    setHidden(homeEl, true)
    setHidden(threadEl, false)
    const pendingUserText = consumePendingUserMessage({ flowId: flow.id })
    renderThread({ threadEl, flow, currentStepId, pendingUserText, handleBehavior })

    if (panel === "roleDetails" && actionIdFromUrl) {
      showRoleDetailsPanel({ actionId: actionIdFromUrl })
    }
  }

  const handleSend = () => {
    const text = String(inputEl.value || "").trim()
    if (!text) return

    if (view === VIEW.home) {
      setPendingUserMessage({ flowId: flow.id, text })
      const rule = flow.entry.send
      const stepId = rule.type === "linear" ? rule.nextStepId : pickStepFromByIntent({ rule, inputText: text })
      handleNavigate({ nextView: VIEW.thread, nextStepId: stepId })
      return
    }

    setPendingUserMessage({ flowId: flow.id, text })
    const stepIndex = flow.steps.findIndex((s) => s.id === currentStepId)
    const currentStep = stepIndex === -1 ? flow.steps[flow.steps.length - 1] : flow.steps[stepIndex]
    const nextStepId = pickNextStepId({ currentStep, inputText: text })
    handleNavigate({ nextView: VIEW.thread, nextStepId: nextStepId })
  }

  sendBtn.addEventListener("click", handleSend)
  inputEl.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return
    handleSend()
  })

  restartBtn?.addEventListener("click", handleRestart)
  sidePanelCloseBtn?.addEventListener("click", hideSidePanel)

  document.addEventListener("click", (e) => {
    const path = typeof e.composedPath === "function" ? e.composedPath() : []

    const actionBtn = path.find(
      (n) => n instanceof HTMLButtonElement && n.classList.contains("jobRecBtn") && n.hasAttribute("data-action-id"),
    )

    if (!(actionBtn instanceof HTMLButtonElement)) return

    const actionId = actionBtn.getAttribute("data-action-id") || ""
    if (!actionId) return

    if (actionId.startsWith("exploreRole")) {
      showRoleDetailsPanel({ actionId })
    }
  })

  const flowPickerHint = allFlows.length > 1 ? `Try: ?flow=${allFlows[0].id} or ?flow=${allFlows[1].id}` : ""
  inputEl.setAttribute("aria-label", flowPickerHint ? `Message. ${flowPickerHint}` : "Message")

  render()
}

