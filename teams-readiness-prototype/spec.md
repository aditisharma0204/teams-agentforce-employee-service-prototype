# Teams Employee-Agent Prototype Spec (Chat-only)

This spec is the single source of truth for the clickable prototype: **frames**, **exact copy**, and **click behavior**.

## Characters
- **User**: Julia, Engineering Manager (team of 12)
- **Agent**: Employee Agent (Cornerstone Workforce Intelligence)

## Data shown (from provided assets)
- **Team size**: 12
- **Skills Overview KPIs**: 88% Core Engineering Skills, 45% AI Readiness, 72% Cloud Platform Expertise
- **Skills Momentum**: +38 / -11 (last 90 days), 27% Critical Skill Gap
- **Top gaps (initiative-aligned)**: Prompt Engineering, AI/ML Fundamentals, Vector databases / retrieval basics (all Low)
- **Learning plan**: 3 short courses (AI Fundamentals, Prompting, Retrieval/Vector DB Basics)
- **Learning impact**: 72% AI Readiness (7 days view)

## Frames (7 total)

### Frame 0 — Entry / Context
- **User message**: “Show me the skills overview for my engineering team”
- **Agent message**:
  - “Got it. I’ll pull a skills overview for your engineering team using Cornerstone Workforce Intelligence. This includes skill coverage trends and recent movement.”
  - **Card**: `assets/skills_overview.png`
- **Suggested prompts**:
  - “For our upcoming AI feature, what are the top skill gaps?”
  - “Can you share some skills momentum over the last 90 days?”

### Frame 1 — Skills Momentum (optional but compelling)
- **User message**: “Can you share some skills momentum over the last 90 days?”
- **Agent message**:
  - “Yes — here’s your team’s skills momentum from Cornerstone, including skill movement and the current critical gap level.”
  - **Card**: `assets/skills_momentum.png`
- **Suggested prompts**:
  - “For our upcoming AI feature, what are the top skill gaps?”

### Frame 2 — Gap Analysis (initiative-aligned)
- **User message**: “For our upcoming AI feature, what are the top skill gaps?”
- **Agent message**:
  - “I mapped your initiative requirements to your team’s current skill coverage. Here are the top gaps that will impact delivery speed and quality.”
  - **Card**: `assets/gap_analysis.png`
- **CTA**:
  - Primary: “Assign training to close these gaps”

### Frame 3 — Recommended Learning (accelerated)
- **User message**: “Assign training to close these gaps.”
- **Agent message**:
  - “Okay. I’m generating a targeted learning plan optimized for fast readiness — not long courses.”
  - **Card**: `assets/recommended_learning.png`
- **CTA**:
  - Primary: “Assign Courses”

### Frame 4 — Assignment confirmation (lightweight)
- **System-style confirmation** (agent message):
  - “Assigned the recommended courses to **8 engineers** (targeted to roles most critical for the AI feature).”
- **Suggested prompt**:
  - “Can you show me the impact for this training?”

### Frame 5 — Learning Impact
- **User message**: “Can you show me the impact for this training”
- **Agent message**:
  - “Here’s the projected readiness impact based on the assigned courses.”
  - **Card**: `assets/learning_impact.png`
- **CTA**:
  - Primary: “Share with stakeholders”
  - Secondary: “Create action plan”

### Frame 6 — Share-ready summary / Next steps
- **Agent message** (share-ready summary card):
  - **Title**: “Next Steps — AI Feature Readiness”
  - **Bullets**:
    - “AI readiness is **45%** today; projected to reach **72%** (7 days) after assigned training.”
    - “Top gaps to close: **Prompt Engineering**, **AI/ML Fundamentals**, **Vector DB / Retrieval basics**.”
    - “Assigned: **3 short courses** to **8 engineers** (of 12).”
    - “Re-check readiness in **7 days** and adjust the plan if gaps remain.”
  - **Buttons**:
    - “Copy summary”
    - “Share to channel” (mock)

## Interaction rules (click map)
- **Suggested prompts**:
  - From Frame 0 → jump to Frame 2 (gaps) or Frame 1 (momentum)
  - From Frame 1 → jump to Frame 2 (gaps)
  - From Frame 4 → jump to Frame 5 (impact)
- **CTAs**:
  - Frame 2 “Assign training…” → Frame 3
  - Frame 3 “Assign Courses” → Frame 4
  - Frame 5 “Share with stakeholders” → Frame 6
  - Frame 5 “Create action plan” → Frame 6 (same destination in this prototype)

