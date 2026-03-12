const isObject = (v) => Boolean(v) && typeof v === "object" && !Array.isArray(v)

const assert = (condition, message) => {
  if (condition) return
  throw new Error(message)
}

const assertString = (value, message) => assert(typeof value === "string" && value.trim().length > 0, message)

const validateBehavior = (behavior, contextLabel) => {
  assert(isObject(behavior), `${contextLabel}: behavior must be an object`)
  assertString(behavior.type, `${contextLabel}: behavior.type is required`)

  if (behavior.type === "prefillComposer") {
    assertString(behavior.text, `${contextLabel}: behavior.text is required`)
    return
  }

  if (behavior.type === "jumpToStep") {
    assertString(behavior.stepId, `${contextLabel}: behavior.stepId is required`)
    return
  }

  throw new Error(`${contextLabel}: unsupported behavior.type "${behavior.type}"`)
}

const validateEntry = (entry) => {
  assert(isObject(entry), "entry must be an object")
  assertString(entry.title, "entry.title is required")
  assertString(entry.subtitle, "entry.subtitle is required")
  assert(Array.isArray(entry.suggestedActions), "entry.suggestedActions must be an array")

  entry.suggestedActions.forEach((a, idx) => {
    assertString(a?.id, `entry.suggestedActions[${idx}].id is required`)
    assertString(a?.label, `entry.suggestedActions[${idx}].label is required`)
    if (a?.iconSrc != null) assert(typeof a.iconSrc === "string", `entry.suggestedActions[${idx}].iconSrc must be a string`)
    validateBehavior(a?.behavior, `entry.suggestedActions[${idx}]`)
  })

  assert(isObject(entry.send), "entry.send must be an object")
  assertString(entry.send.type, "entry.send.type is required")

  if (entry.send.type === "byIntent") {
    assert(Array.isArray(entry.send.intents), "entry.send.intents must be an array")
    assertString(entry.send.fallbackStepId, "entry.send.fallbackStepId is required")
    entry.send.intents.forEach((i, idx) => {
      assertString(i?.matchText, `entry.send.intents[${idx}].matchText is required`)
      assertString(i?.nextStepId, `entry.send.intents[${idx}].nextStepId is required`)
    })
    return
  }

  if (entry.send.type === "linear") {
    assertString(entry.send.nextStepId, "entry.send.nextStepId is required")
    return
  }

  throw new Error(`entry.send.type "${entry.send.type}" is not supported`)
}

const validateAttachments = (attachments, stepLabel) => {
  assert(Array.isArray(attachments), `${stepLabel}.attachments must be an array`)

  attachments.forEach((a, idx) => {
    assert(isObject(a), `${stepLabel}.attachments[${idx}] must be an object`)
    assertString(a.type, `${stepLabel}.attachments[${idx}].type is required`)

    if (a.type === "skillsOverviewCard") return

    if (a.type === "imageCard") {
      if (a.title != null) assert(typeof a.title === "string", `${stepLabel}.attachments[${idx}].title must be a string`)
      assertString(a.imageSrc, `${stepLabel}.attachments[${idx}].imageSrc is required`)
      if (a.alt != null) assert(typeof a.alt === "string", `${stepLabel}.attachments[${idx}].alt must be a string`)
      return
    }

    if (a.type === "jobRecommendationsCard") {
      if (a.headerTitle != null) assert(typeof a.headerTitle === "string", `${stepLabel}.attachments[${idx}].headerTitle must be a string`)
      if (a.headerSubtitle != null) assert(typeof a.headerSubtitle === "string", `${stepLabel}.attachments[${idx}].headerSubtitle must be a string`)
      if (a.brandIconSrc != null) assert(typeof a.brandIconSrc === "string", `${stepLabel}.attachments[${idx}].brandIconSrc must be a string`)
      assert(Array.isArray(a.jobs), `${stepLabel}.attachments[${idx}].jobs must be an array`)

      a.jobs.forEach((job, jIdx) => {
        const jobLabel = `${stepLabel}.attachments[${idx}].jobs[${jIdx}]`
        assert(isObject(job), `${jobLabel} must be an object`)
        assertString(job.title, `${jobLabel}.title is required`)
        assert(typeof job.matchPercent === "number", `${jobLabel}.matchPercent must be a number`)
        assertString(job.summary, `${jobLabel}.summary is required`)
        assertString(job.whyFit, `${jobLabel}.whyFit is required`)
        assert(Array.isArray(job.skillsHave), `${jobLabel}.skillsHave must be an array`)
        assert(Array.isArray(job.skillsNeed), `${jobLabel}.skillsNeed must be an array`)

        if (job.keyResponsibilities != null) {
          assert(Array.isArray(job.keyResponsibilities), `${jobLabel}.keyResponsibilities must be an array`)
        }

        if (job.skillsToBuildNext != null) {
          assert(Array.isArray(job.skillsToBuildNext), `${jobLabel}.skillsToBuildNext must be an array`)
        }

        if (job.suggestedLearnings != null) {
          assert(Array.isArray(job.suggestedLearnings), `${jobLabel}.suggestedLearnings must be an array`)
        }

        if (job.actions != null) {
          assert(Array.isArray(job.actions), `${jobLabel}.actions must be an array`)
          job.actions.forEach((act, aIdx) => {
            assertString(act?.id, `${jobLabel}.actions[${aIdx}].id is required`)
            assertString(act?.label, `${jobLabel}.actions[${aIdx}].label is required`)
            validateBehavior(act?.behavior, `${jobLabel}.actions[${aIdx}]`)
          })
        }
      })

      return
    }

    throw new Error(`${stepLabel}.attachments[${idx}].type "${a.type}" is not supported`)
  })
}

const validateNext = (next, stepLabel) => {
  if (next == null) return

  assert(isObject(next), `${stepLabel}.next must be an object`)
  assertString(next.type, `${stepLabel}.next.type is required`)

  if (next.type === "linear") {
    assertString(next.nextStepId, `${stepLabel}.next.nextStepId is required`)
    return
  }

  if (next.type === "byIntent") {
    assert(Array.isArray(next.intents), `${stepLabel}.next.intents must be an array`)
    assertString(next.fallbackStepId, `${stepLabel}.next.fallbackStepId is required`)
    next.intents.forEach((i, idx) => {
      assertString(i?.matchText, `${stepLabel}.next.intents[${idx}].matchText is required`)
      assertString(i?.nextStepId, `${stepLabel}.next.intents[${idx}].nextStepId is required`)
    })
    return
  }

  throw new Error(`${stepLabel}.next.type "${next.type}" is not supported`)
}

export const validateFlow = (flow) => {
  assert(isObject(flow), "flow must be an object")
  assertString(flow.id, "flow.id is required")
  assertString(flow.title, "flow.title is required")
  assert(isObject(flow.persona), "flow.persona must be an object")
  assertString(flow.persona.name, "flow.persona.name is required")
  assertString(flow.persona.role, "flow.persona.role is required")

  validateEntry(flow.entry)

  assert(Array.isArray(flow.steps), "flow.steps must be an array")

  const ids = new Set()
  flow.steps.forEach((s, idx) => {
    const stepLabel = `steps[${idx}]`
    assert(isObject(s), `${stepLabel} must be an object`)
    assertString(s.id, `${stepLabel}.id is required`)
    assertString(s.role, `${stepLabel}.role is required`)
    assert(["user", "agent", "system"].includes(s.role), `${stepLabel}.role must be user|agent|system`)
    assertString(s.text, `${stepLabel}.text is required`)
    validateAttachments(s.attachments, stepLabel)

    assert(Array.isArray(s.chips), `${stepLabel}.chips must be an array`)
    s.chips.forEach((c, cIdx) => {
      assertString(c?.id, `${stepLabel}.chips[${cIdx}].id is required`)
      assertString(c?.label, `${stepLabel}.chips[${cIdx}].label is required`)
      validateBehavior(c?.behavior, `${stepLabel}.chips[${cIdx}]`)
    })

    assert(Array.isArray(s.actions), `${stepLabel}.actions must be an array`)
    s.actions.forEach((a, aIdx) => {
      assertString(a?.id, `${stepLabel}.actions[${aIdx}].id is required`)
      assertString(a?.label, `${stepLabel}.actions[${aIdx}].label is required`)
      validateBehavior(a?.behavior, `${stepLabel}.actions[${aIdx}]`)
    })

    validateNext(s.next, stepLabel)

    assert(!ids.has(s.id), `${stepLabel}.id must be unique (duplicate "${s.id}")`)
    ids.add(s.id)
  })
}

