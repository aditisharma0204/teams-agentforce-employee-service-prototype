import { escapeHtml } from "../utils/dom.js"

const matchPillTone = (matchPercent) => {
  if (matchPercent >= 80) return "good"
  if (matchPercent >= 70) return "mid"
  return "warn"
}

const renderImageCard = (attachment) => {
  const card = document.createElement("div")
  card.className = "heroCard"

  const title = attachment.title ? `<div class="imageCard__title">${escapeHtml(attachment.title)}</div>` : ""
  const alt = attachment.alt ? escapeHtml(attachment.alt) : ""

  card.innerHTML = `
    <img class="heroCard__topLine" alt="" src="./assets/figma/top_line.svg" />
    <div class="heroCard__inner">
      ${title}
      <img class="imageCard__img" alt="${alt}" src="${escapeHtml(attachment.imageSrc)}" />
    </div>
  `

  return card
}

const renderJobRecommendationsCard = (attachment) => {
  const card = document.createElement("div")
  card.className = "jobRecCard"

  const headerTitle = attachment.headerTitle || "Job Recommendations"
  const headerSubtitle = attachment.headerSubtitle || "Powered by Cornerstone"
  const brandIconSrc = attachment.brandIconSrc || "./assets/figma/CSOD-icon-entity.svg"
  const jobs = Array.isArray(attachment.jobs) ? attachment.jobs : []

  const jobsHtml = jobs
    .map((job, idx) => {
      const tone = matchPillTone(job.matchPercent)
      const actions = Array.isArray(job.actions) ? job.actions : []

      const skillsHave = (job.skillsHave || []).map((s) => `<li>${escapeHtml(s)}</li>`).join("")
      const skillsNeed = (job.skillsNeed || []).map((s) => `<li>${escapeHtml(s)}</li>`).join("")

      const actionsHtml = actions
        .map(
          (a) => `
            <button class="jobRecBtn" type="button" data-action-id="${escapeHtml(a.id)}" aria-label="${escapeHtml(a.label)}">
              ${escapeHtml(a.label)}
            </button>
          `,
        )
        .join("")

      const divider = idx === 0 ? "" : `<div class="jobRecDivider" aria-hidden="true"></div>`

      return `
        ${divider}
        <section class="jobRecRole" aria-label="${escapeHtml(job.title)}">
          <div class="jobRecRole__top">
            <div class="jobRecRole__title">${escapeHtml(job.title)}</div>
            <div class="matchPill matchPill--${tone}" aria-label="${escapeHtml(String(job.matchPercent))}% match">${escapeHtml(
        `${job.matchPercent}% Match`,
      )}</div>
          </div>

          <div class="jobRecRole__summary">${escapeHtml(job.summary)}</div>

          <div class="jobRecSection">
            <div class="jobRecSection__title">Why this role fits your profile</div>
            <div class="jobRecSection__body">${escapeHtml(job.whyFit)}</div>
          </div>

          <div class="jobRecSection">
            <div class="jobRecSection__title">Skills you already demonstrate:</div>
            <ul class="jobRecList">${skillsHave}</ul>
          </div>

          <div class="jobRecSection">
            <div class="jobRecSection__title">Skills that could strengthen your readiness:</div>
            <ul class="jobRecList">${skillsNeed}</ul>
          </div>

          ${actionsHtml ? `<div class="jobRecActions" aria-label="Actions">${actionsHtml}</div>` : ""}
        </section>
      `
    })
    .join("")

  card.innerHTML = `
    <div class="jobRecHeader">
      <img class="jobRecHeader__icon" alt="" src="${escapeHtml(brandIconSrc)}" />
      <div class="jobRecHeader__titles">
        <div class="jobRecHeader__title">${escapeHtml(headerTitle)}</div>
        <div class="jobRecHeader__subtitle">${escapeHtml(headerSubtitle)}</div>
      </div>
    </div>
    <div class="jobRecBody" aria-label="Job recommendations">${jobsHtml}</div>
  `

  // Action buttons are emitted for layout fidelity.
  return card
}

const renderSkillsOverviewCard = () => {
  const card = document.createElement("div")
  card.className = "heroCard"

  card.innerHTML = `
    <img class="heroCard__topLine" alt="" src="./assets/figma/top_line.svg" />
    <div class="heroCard__inner">
      <div class="heroHeader">
        <div class="heroHeader__left">
          <div class="heroHeader__iconWrap">
            <img alt="" src="./assets/figma/CSOD-icon-entity.svg" />
          </div>
          <div class="heroHeader__titles">
            <div class="heroHeader__title">Engineering Team Skills Overview</div>
            <div class="heroHeader__subtitle">Cornerstone Workforce Intelligence</div>
          </div>
        </div>
        <div class="heroHeader__more" aria-hidden="true"></div>
      </div>

      <div class="chartCard" aria-label="Skill Coverage Trends">
        <div class="chartCard__bg"><img alt="" src="./assets/figma/card_bg.svg" /></div>
        <div class="chartCard__title">Skill Coverage Trends</div>
        <div class="chartCard__tabs">
          <span class="active">30 days</span>
          <span>90 days</span>
          <span>180 days</span>
        </div>

        <div class="kpiRows">
          <div class="kpiRow">
            <img alt="" src="./assets/figma/trend_core.svg" />
            <div class="kpiMeta">
              <div class="kpiMeta__value">88%</div>
              <div class="kpiMeta__label">Core Engineering Skills</div>
            </div>
          </div>
          <div class="kpiRow">
            <img alt="" src="./assets/figma/trend_ai.svg" />
            <div class="kpiMeta">
              <div class="kpiMeta__value">45%</div>
              <div class="kpiMeta__label">AI Readiness</div>
            </div>
          </div>
          <div class="kpiRow">
            <img alt="" src="./assets/figma/trend_cloud.svg" />
            <div class="kpiMeta">
              <div class="kpiMeta__value">72%</div>
              <div class="kpiMeta__label">Cloud Platform Expertise</div>
            </div>
          </div>
        </div>
      </div>

      <div class="viewDetails" aria-label="View details">
        <span class="viewDetails__text">View details</span>
        <span class="viewDetails__arrow"></span>
      </div>

      <div class="heroFooter">
        The team shows strong growth in core engineering and cloud infrastructure capabilities. AI readiness is still emerging, indicating a gap for upcoming AI-driven initiatives.
      </div>
    </div>
  `

  return card
}

const REGISTRY = {
  imageCard: renderImageCard,
  jobRecommendationsCard: renderJobRecommendationsCard,
  skillsOverviewCard: renderSkillsOverviewCard
}

export const renderAttachment = (attachment) => {
  const renderer = REGISTRY[attachment.type]
  if (!renderer) return null
  return renderer(attachment)
}

