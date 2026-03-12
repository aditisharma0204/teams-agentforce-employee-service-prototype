import { clearElement, escapeHtml, isEnterOrSpace } from "../utils/dom.js"

const renderSuggestedAction = ({ action, handleBehavior }) => {
  const btn = document.createElement("button")
  btn.type = "button"
  btn.className = "homeCard"
  btn.setAttribute("aria-label", action.label)

  const iconSrc = action.iconSrc ? escapeHtml(action.iconSrc) : "./assets/figma/sparkles.svg"

  btn.innerHTML = `
    <img class="homeCard__icon" alt="" src="${iconSrc}" />
    <div class="homeCard__text">${escapeHtml(action.label)}</div>
  `

  const handleActivate = () =>
    handleBehavior(action.behavior, { userText: action.behavior?.type === "prefillComposer" ? action.behavior.text : action.label })

  btn.addEventListener("click", handleActivate)
  btn.addEventListener("keydown", (e) => {
    if (!isEnterOrSpace(e)) return
    e.preventDefault()
    handleActivate()
  })

  return btn
}

export const renderHome = ({ homeEl, entry, handleBehavior }) => {
  if (!homeEl) return

  clearElement(homeEl)

  homeEl.innerHTML = `
    <div class="home__wrap">
      <div class="home__greeting">
        <div class="home__persona">
          <div class="home__personaIcon">
            <img alt="" src="./assets/figma/it_service_management_small.svg" />
          </div>
        </div>
        <div>
          <h1 class="home__title">${escapeHtml(entry.title)}</h1>
          <p class="home__subtitle">${escapeHtml(entry.subtitle)}</p>
        </div>
      </div>
      <div class="home__cards" aria-label="Suggested actions"></div>
    </div>
  `

  const cardsWrap = homeEl.querySelector(".home__cards")
  if (!cardsWrap) return

  entry.suggestedActions.forEach((action) => {
    cardsWrap.appendChild(renderSuggestedAction({ action, handleBehavior }))
  })
}

