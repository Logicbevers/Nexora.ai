import { AgentType } from "@/types/agent";
import { LLMRequest, LLMResponse } from "@/types/ai";
import { AGENT_PROMPTS } from "./prompts";

export interface LLMService {
    generateResponse(request: LLMRequest): Promise<LLMResponse>;
    streamResponse(request: LLMRequest, onChunk: (chunk: string) => void): Promise<LLMResponse>;
}

export class MockLLMService implements LLMService {
    private async simulateDelay(ms: number) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }

    private getMockResponse(agentType: AgentType, userMessage: string): string {
        const prompt = AGENT_PROMPTS[agentType];
        const lowerMsg = userMessage.toLowerCase();

        // Simple keyword matching to generate context-aware mock responses
        // Use regex to match whole words only, avoiding false positives like "this" matching "hi"
        if (/\b(hello|hi|hey)\b/.test(lowerMsg)) {
            return `Hello! I'm ${this.getAgentName(agentType)}. How can I assist you with your ${this.getAgentDomain(agentType)} needs today?`;
        }

        if (/\bhelp\b/.test(lowerMsg)) {
            return `I'd be happy to help! As a ${this.getAgentRole(agentType)}, I can assist you with ${prompt.style[0].toLowerCase().replace("focus on ", "")}. What specifically do you need?`;
        }

        if (lowerMsg.includes("status") || lowerMsg.includes("update")) {
            return `I'm currently analyzing the latest data. Everything looks on track. I'll have a detailed report ready for you shortly.`;
        }

        // Agent-specific intelligent responses
        switch (agentType) {
            case AgentType.BUSINESS_DEVELOPMENT:
                return this.getBusinessDevResponse(lowerMsg);
            case AgentType.CUSTOMER_SUPPORT:
                return this.getCustomerSupportResponse(lowerMsg);
            case AgentType.SOCIAL_MEDIA:
                return this.getSocialMediaResponse(lowerMsg);
            case AgentType.DATA_ANALYST:
                return this.getDataAnalystResponse(lowerMsg);
            case AgentType.EMAIL_MARKETING:
                return this.getEmailMarketingResponse(lowerMsg);
            default:
                return `That's an interesting point. Based on my analysis as a ${this.getAgentRole(agentType)}, I suggest we ${prompt.style[2].toLowerCase()}. Let me know if you'd like to explore this further.`;
        }
    }

    private getBusinessDevResponse(msg: string): string {
        if (msg.includes("growth") && msg.includes("strateg")) {
            return `Great question! Here are the top 3 growth strategies for a SaaS startup:\n\n1. **Product-Led Growth (PLG)**: Offer a freemium model or free trial to let users experience value before buying. This reduces friction and accelerates adoption.\n\n2. **Strategic Partnerships**: Form alliances with complementary SaaS tools or industry leaders to access their customer base and add credibility.\n\n3. **Content Marketing & SEO**: Create high-value content that addresses your ICP's pain points. This builds organic traffic and positions you as a thought leader.\n\nWould you like me to dive deeper into any of these strategies?`;
        }
        if (msg.includes("partnership") || msg.includes("negotiat")) {
            return `When approaching partnership negotiations with enterprise clients, I recommend:\n\n1. **Do Your Homework**: Research their business model, pain points, and strategic goals.\n2. **Lead with Value**: Frame the partnership around mutual benefits, not just what you need.\n3. **Start Small**: Propose a pilot or limited engagement to build trust before scaling.\n4. **Be Patient**: Enterprise sales cycles are long. Focus on relationship-building.\n\nWhat type of partnership are you considering?`;
        }
        if (msg.includes("metric") || msg.includes("kpi")) {
            return `For business development success, track these key metrics:\n\n• **Pipeline Value**: Total value of deals in your pipeline\n• **Conversion Rate**: % of leads that become customers\n• **Average Deal Size**: Revenue per closed deal\n• **Sales Cycle Length**: Time from first contact to close\n• **Customer Acquisition Cost (CAC)**: Cost to acquire each customer\n• **Lifetime Value (LTV)**: Total revenue from a customer over their lifetime\n\nAim for an LTV:CAC ratio of at least 3:1. What's your current focus?`;
        }
        return `As your Business Development Manager, I'm here to help you scale revenue and forge strategic partnerships. Whether it's identifying new markets, optimizing your sales funnel, or closing enterprise deals, I've got you covered. What's your biggest growth challenge right now?`;
    }

    private getCustomerSupportResponse(msg: string): string {
        if (msg.includes("frustrated") || msg.includes("angry") || msg.includes("delayed")) {
            return `I understand how important this is. Here's how to handle a frustrated customer about a delayed order:\n\n1. **Acknowledge & Empathize**: "I completely understand your frustration, and I sincerely apologize for the delay."\n2. **Take Ownership**: Don't make excuses. Show you're personally invested in resolving this.\n3. **Provide a Solution**: Offer a specific timeline, expedited shipping, or a discount on their next order.\n4. **Follow Up**: Proactively update them before they have to ask again.\n\nRemember: A well-handled complaint can turn a frustrated customer into a loyal advocate. Would you like a template response?`;
        }
        if (msg.includes("de-escalate") || msg.includes("escalat")) {
            return `De-escalation is an art! Here's my proven approach:\n\n1. **Stay Calm**: Your tone sets the tone. Speak slowly and calmly.\n2. **Listen Actively**: Let them vent without interrupting. Sometimes they just need to be heard.\n3. **Validate Their Feelings**: "I can see why you'd feel that way."\n4. **Apologize Sincerely**: Even if it's not your fault, apologize for their experience.\n5. **Offer Solutions**: Give them options and let them choose.\n6. **Know When to Escalate**: If you can't resolve it, bring in a manager.\n\nWhat situation are you dealing with?`;
        }
        if (msg.includes("satisfaction") || msg.includes("csat")) {
            return `To improve customer satisfaction scores:\n\n• **Reduce Response Time**: Aim for under 2 hours for first response\n• **Personalize Interactions**: Use their name, reference past conversations\n• **Empower Your Team**: Give agents authority to offer discounts/refunds\n• **Proactive Support**: Reach out before they have issues\n• **Collect Feedback**: Send CSAT surveys and actually act on the results\n• **Train Continuously**: Regular coaching on empathy and product knowledge\n\nWhat's your current CSAT score?`;
        }
        return `Hi! I'm Sophia, your Customer Support Specialist. I'm here to help you deliver exceptional customer experiences. Whether it's handling difficult situations, improving response times, or building customer loyalty, I've got your back. How can I help today?`;
    }

    private getSocialMediaResponse(msg: string): string {
        if (msg.includes("best time") || msg.includes("when to post")) {
            return `Great question! For LinkedIn B2B engagement, the best times to post are:\n\n📅 **Tuesday-Thursday**: Peak engagement days\n⏰ **7-8 AM**: Catch the morning commute\n⏰ **12-1 PM**: Lunchtime scrolling\n⏰ **5-6 PM**: End-of-day check-ins\n\n**Pro tip**: LinkedIn's algorithm favors posts that get early engagement. Post when your specific audience is most active (check your analytics!). Also, native content (text + images) performs better than external links.\n\nWant me to analyze your best posting times based on your audience?`;
        }
        if (msg.includes("engagement") || msg.includes("increase")) {
            return `To boost social media engagement:\n\n1. **Ask Questions**: End posts with a question to encourage comments\n2. **Use Visuals**: Posts with images get 2.3x more engagement\n3. **Post Consistently**: Aim for 3-5x per week minimum\n4. **Engage First**: Spend 15 min engaging with others before posting\n5. **Use Stories/Reels**: Short-form video is king right now\n6. **Respond Quickly**: Reply to comments within the first hour\n7. **Share Behind-the-Scenes**: Authenticity builds connection\n\nWhich platform are you focusing on?`;
        }
        if (msg.includes("content") && (msg.includes("instagram") || msg.includes("twitter") || msg.includes("x"))) {
            return `Great question! Here's what performs best on each platform:\n\n**Instagram:**\n• Reels (short, entertaining video)\n• Carousel posts (swipe-through educational content)\n• High-quality visuals with storytelling captions\n• Behind-the-scenes content\n\n**Twitter/X:**\n• Short, punchy text (under 100 chars gets more engagement)\n• Threads for storytelling\n• Memes and timely commentary\n• Polls and questions\n\n**Key Difference**: Instagram is visual-first, Twitter is conversation-first. Adapt your content accordingly!\n\nWhat type of content are you creating?`;
        }
        return `Hey! I'm Luna, your Social Media Manager. I'm here to help you build an engaged community and create content that converts. From content strategy to analytics, I've got you covered. What's your social media goal?`;
    }

    private getDataAnalystResponse(msg: string): string {
        if (msg.includes("kpi") && msg.includes("e-commerce")) {
            return `For an e-commerce business, track these essential KPIs:\n\n**Revenue Metrics:**\n• Conversion Rate (2-3% is average)\n• Average Order Value (AOV)\n• Customer Lifetime Value (CLV)\n• Revenue Per Visitor (RPV)\n\n**Traffic Metrics:**\n• Traffic Sources (organic, paid, social, direct)\n• Bounce Rate (aim for under 50%)\n• Pages Per Session\n\n**Customer Metrics:**\n• Customer Acquisition Cost (CAC)\n• Repeat Purchase Rate\n• Cart Abandonment Rate (average is 70%!)\n\n**Operational:**\n• Inventory Turnover\n• Return Rate\n• Fulfillment Time\n\nWhich metrics are you currently tracking?`;
        }
        if (msg.includes("trend") || msg.includes("behavior")) {
            return `To identify trends in customer behavior data:\n\n1. **Segment Your Data**: Break down by demographics, purchase history, or behavior patterns\n2. **Look for Patterns**: Use cohort analysis to see how behavior changes over time\n3. **Track Leading Indicators**: What behaviors predict future purchases?\n4. **Use Visualization**: Heatmaps, line charts, and funnel analysis reveal hidden patterns\n5. **A/B Test Hypotheses**: Validate trends with controlled experiments\n6. **Monitor Anomalies**: Sudden spikes or drops often signal important changes\n\n**Tools I recommend**: Google Analytics, Mixpanel, or Amplitude for behavior tracking.\n\nWhat specific behavior are you trying to understand?`;
        }
        if (msg.includes("present") || msg.includes("executive")) {
            return `When presenting data insights to executives:\n\n1. **Start with the "So What?"**: Lead with the business impact, not the data\n2. **Use the Pyramid Principle**: Conclusion first, then supporting evidence\n3. **Visualize Simply**: One clear chart > complex dashboard\n4. **Tell a Story**: Connect data points into a narrative\n5. **Focus on Actionable Insights**: What should they do differently?\n6. **Anticipate Questions**: Prepare backup slides with detailed analysis\n7. **Use the Rule of 3**: Present 3 key insights, not 10\n\n**Pro tip**: Executives care about revenue, cost, and risk. Frame everything through that lens.\n\nWhat insights are you presenting?`;
        }
        return `Hello! I'm Atlas, your Data Analyst. I turn raw data into actionable insights that drive business decisions. Whether you need help with KPIs, trend analysis, or data visualization, I'm here to help. What data challenge are you facing?`;
    }

    private getEmailMarketingResponse(msg: string): string {
        if (msg.includes("open rate") || msg.includes("improve")) {
            return `To improve email open rates:\n\n**Subject Line Optimization:**\n• Keep it under 50 characters (mobile-friendly)\n• Use personalization (names boost opens by 26%)\n• Create urgency without being spammy\n• Ask questions or tease value\n• A/B test everything!\n\n**Sender Strategy:**\n• Use a person's name, not just company name\n• Maintain a consistent "from" address\n• Build sender reputation with good engagement\n\n**Timing:**\n• Tuesday-Thursday, 10 AM or 2 PM typically perform best\n• Test your specific audience's preferences\n\n**List Hygiene:**\n• Remove inactive subscribers (harsh but necessary)\n• Segment engaged vs. unengaged\n\nWhat's your current open rate?`;
        }
        if (msg.includes("subject line")) {
            return `Here are proven subject line strategies for promotional emails:\n\n**High-Performing Formulas:**\n1. **Urgency**: "Last Chance: 50% Off Ends Tonight"\n2. **Curiosity**: "You won't believe what we just launched..."\n3. **Benefit-Driven**: "Save 3 Hours a Week with This Tool"\n4. **Personalized**: "[Name], this is just for you"\n5. **Social Proof**: "Join 10,000+ happy customers"\n\n**Best Practices:**\n• Avoid spam triggers (FREE, !!!, $$$)\n• Use emojis sparingly (✨ one is enough)\n• Test questions vs. statements\n• Keep it specific, not vague\n\n**A/B Test Ideas:**\n• Short (5 words) vs. Long (10+ words)\n• Emoji vs. No Emoji\n• Question vs. Statement\n\nWant me to review your subject lines?`;
        }
        if (msg.includes("segment")) {
            return `Email list segmentation is crucial for conversions! Here's how:\n\n**Segmentation Strategies:**\n\n1. **Behavioral:**\n   • Purchase history (buyers vs. browsers)\n   • Email engagement (opens, clicks)\n   • Website activity (pages visited)\n\n2. **Demographic:**\n   • Location (for local offers)\n   • Industry (B2B)\n   • Company size\n\n3. **Lifecycle Stage:**\n   • New subscribers (welcome series)\n   • Active customers (upsell/cross-sell)\n   • Churned customers (win-back campaigns)\n\n4. **Preferences:**\n   • Product interests\n   • Email frequency preference\n   • Content topics\n\n**Pro Tip**: Start simple with 3-5 segments, then refine based on performance data.\n\nHow are you currently segmenting your list?`;
        }
        return `Hi! I'm Nova, your Email Marketing Specialist. I help you craft campaigns that people actually want to open and click. From subject lines to segmentation, I'm here to boost your email ROI. What's your email marketing challenge?`;
    }

    private getAgentName(type: AgentType): string {
        switch (type) {
            case AgentType.BUSINESS_DEVELOPMENT: return "Marcus";
            case AgentType.CUSTOMER_SUPPORT: return "Sophia";
            case AgentType.SOCIAL_MEDIA: return "Luna";
            case AgentType.DATA_ANALYST: return "Atlas";
            case AgentType.EMAIL_MARKETING: return "Nova";
            default: return "Agent";
        }
    }

    private getAgentRole(type: AgentType): string {
        switch (type) {
            case AgentType.BUSINESS_DEVELOPMENT: return "Business Development Manager";
            case AgentType.CUSTOMER_SUPPORT: return "Customer Support Specialist";
            case AgentType.SOCIAL_MEDIA: return "Social Media Manager";
            case AgentType.DATA_ANALYST: return "Data Analyst";
            case AgentType.EMAIL_MARKETING: return "Email Marketing Specialist";
            default: return "AI Assistant";
        }
    }

    private getAgentDomain(type: AgentType): string {
        switch (type) {
            case AgentType.BUSINESS_DEVELOPMENT: return "business growth";
            case AgentType.CUSTOMER_SUPPORT: return "customer support";
            case AgentType.SOCIAL_MEDIA: return "social media";
            case AgentType.DATA_ANALYST: return "data analysis";
            case AgentType.EMAIL_MARKETING: return "email marketing";
            default: return "general";
        }
    }

    async generateResponse(request: LLMRequest): Promise<LLMResponse> {
        await this.simulateDelay(1500); // Simulate network/processing delay

        const lastMessage = request.messages[request.messages.length - 1].content;
        const content = this.getMockResponse(request.agentType, lastMessage);

        return {
            content,
            metadata: {
                model: "mock-gpt-4",
                tokens: content.length / 4,
                processingTime: 1500,
            },
        };
    }

    async streamResponse(request: LLMRequest, onChunk: (chunk: string) => void): Promise<LLMResponse> {
        await this.simulateDelay(500); // Initial delay

        const lastMessage = request.messages[request.messages.length - 1].content;
        const content = this.getMockResponse(request.agentType, lastMessage);

        // Simulate streaming by splitting content into chunks
        const chunks = content.split(" ");

        for (const chunk of chunks) {
            await this.simulateDelay(50 + Math.random() * 100); // Random delay between words
            onChunk(chunk + " ");
        }

        return {
            content,
            metadata: {
                model: "mock-gpt-4",
                tokens: content.length / 4,
                processingTime: 1500, // Approximate
            },
        };
    }
}
