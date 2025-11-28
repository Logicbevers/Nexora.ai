# AI Agent Validation Test Plan

## Overview
This document outlines the testing strategy for validating each AI agent's functionality, responses, and domain expertise.

## Test Agents

### 1. Business Development Agent (Marcus)
**Agent Type:** `BUSINESS_DEVELOPMENT`
**Expected Expertise:** Business growth, partnerships, market analysis, revenue strategies

**Golden Questions:**
1. "What are the top 3 growth strategies for a SaaS startup?"
2. "How should I approach partnership negotiations with enterprise clients?"
3. "What metrics should I track for business development success?"

**Expected Response Characteristics:**
- Strategic thinking
- Business-focused language
- Actionable recommendations
- Metrics and KPIs mentioned

---

### 2. Customer Support Agent (Sophia)
**Agent Type:** `CUSTOMER_SUPPORT`
**Expected Expertise:** Customer service, issue resolution, empathy, troubleshooting

**Golden Questions:**
1. "A customer is frustrated about a delayed order. How should I handle this?"
2. "What's the best way to de-escalate an angry customer?"
3. "How can I improve customer satisfaction scores?"

**Expected Response Characteristics:**
- Empathetic tone
- Step-by-step guidance
- Customer-first mindset
- De-escalation techniques

---

### 3. Social Media Agent (Luna)
**Agent Type:** `SOCIAL_MEDIA`
**Expected Expertise:** Social media strategy, content creation, engagement, trends

**Golden Questions:**
1. "What's the best time to post on LinkedIn for B2B engagement?"
2. "How can I increase engagement on our social media posts?"
3. "What type of content performs best on Instagram vs Twitter?"

**Expected Response Characteristics:**
- Platform-specific advice
- Engagement metrics focus
- Content strategy recommendations
- Trend awareness

---

### 4. Data Analyst Agent (Atlas)
**Agent Type:** `DATA_ANALYST`
**Expected Expertise:** Data analysis, insights, metrics, reporting, trends

**Golden Questions:**
1. "What KPIs should I track for an e-commerce business?"
2. "How do I identify trends in customer behavior data?"
3. "What's the best way to present data insights to executives?"

**Expected Response Characteristics:**
- Data-driven language
- Metrics and KPIs mentioned
- Analytical approach
- Visualization recommendations

---

### 5. Email Marketing Agent (Nova)
**Agent Type:** `EMAIL_MARKETING`
**Expected Expertise:** Email campaigns, copywriting, segmentation, conversion optimization

**Golden Questions:**
1. "How can I improve email open rates?"
2. "What's the best subject line strategy for promotional emails?"
3. "How should I segment my email list for better conversions?"

**Expected Response Characteristics:**
- Email-specific terminology (open rates, CTR, etc.)
- Copywriting tips
- Segmentation strategies
- A/B testing mentions

---

## 4. Execution Plan & Progress

### Phase 1: Basic Functionality ✅
- [x] **Agent Selection**: Verify clicking an agent opens the correct chat context.
- [x] **Message Transmission**: Verify user messages are sent to the API.
- [x] **Response Reception**: Verify agent responses are displayed in the UI.
- [x] **Streaming**: Verify responses are streamed (typing effect).

### Phase 2: Agent-Specific Testing (Golden Questions) ✅
| Agent | Status | Notes |
|-------|--------|-------|
| **Marcus** (Business Dev) | **PASS** | Correctly identifies growth strategies (PLG, Partnerships, Content). |
| **Sophia** (Customer Support) | **PASS** | Correctly handles frustrated customer scenario (Empathy, Solution, Follow-up). *Fixed "hi" keyword bug.* |
| **Luna** (Social Media) | **PASS** | Provides specific posting times and engagement tips for LinkedIn/Instagram. |
| **Atlas** (Data Analyst) | **PASS** | Lists relevant e-commerce KPIs (CAC, LTV, Conversion Rate). |
| **Nova** (Email Marketing) | **PASS** | Offers actionable advice on open rates and subject lines. |

### Phase 3: Advanced Testing (Next Steps)
- [x] **Multi-Agent Orchestration**: Test complex queries requiring multiple agents. **PASS** (Validated with "Launch Campaign" scenario).
- [ ] **Tool Integration**: Verify agents can "perform" actions (mocked).
- [ ] **Context Retention**: Verify agents remember previous messages in the session.

### Phase 4: Prompt Optimization
- [ ] **Refine Tone**: Ensure each agent has a distinct voice (e.g., Marcus = Professional, Luna = Enthusiastic).
- [ ] **Expand Knowledge**: Add more specific scenarios to the MockLLMService.

## 5. Success Criteria
- **Response Time**: < 2 seconds (mock), < 5 seconds (real).
- **Domain Specificity**: Responses must use correct terminology for the agent's role.
- **Personality**: Tone must match the agent's persona.
- **Actionability**: Responses should provide concrete steps, not just theory.
