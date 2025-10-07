import axios from "axios";
import { WEBHOOK_CONFIG } from "@/config/webhooks";

export interface LeadData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  urgency?: "emergency" | "within_week" | "planning";
  message?: string;
  uploadedFiles?: string[];
}

export interface LeadSource {
  page: string;
  cta: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  referrer?: string;
}

export interface LeadContext {
  timestamp: string;
  userAgent: string;
  ipAddress?: string;
  sessionId: string;
}

export interface LeadScore {
  priority: "hot" | "warm" | "cold";
  factors: string[];
}

export interface WebhookPayload {
  lead: LeadData;
  source: LeadSource;
  context: LeadContext;
  score: LeadScore;
}

// Generate a session ID if one doesn't exist
const getSessionId = (): string => {
  let sessionId = sessionStorage.getItem("session_id");
  if (!sessionId) {
    sessionId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    sessionStorage.setItem("session_id", sessionId);
  }
  return sessionId;
};

// Calculate lead score based on various factors
export const calculateLeadScore = (lead: LeadData, source: LeadSource): LeadScore => {
  const factors: string[] = [];
  let score = 0;

  // Urgency scoring
  if (lead.urgency === "emergency") {
    score += 30;
    factors.push("Emergency service needed");
  } else if (lead.urgency === "within_week") {
    score += 20;
    factors.push("Needs service within a week");
  }

  // Service type scoring
  if (lead.service.toLowerCase().includes("emergency")) {
    score += 25;
    factors.push("Emergency service type");
  }
  if (lead.service.toLowerCase().includes("installation") || lead.service.toLowerCase().includes("replacement")) {
    score += 15;
    factors.push("High-value service (installation/replacement)");
  }

  // Source scoring
  if (source.cta.toLowerCase().includes("emergency") || source.cta.toLowerCase().includes("call now")) {
    score += 20;
    factors.push("Used urgent CTA");
  }

  // Complete information scoring
  if (lead.phone && lead.email) {
    score += 10;
    factors.push("Provided complete contact information");
  }
  if (lead.message && lead.message.length > 50) {
    score += 5;
    factors.push("Provided detailed message");
  }

  // Time-based scoring (after hours might indicate urgency)
  const hour = new Date().getHours();
  if (hour < 8 || hour > 18) {
    score += 10;
    factors.push("Contact after business hours");
  }

  // Determine priority
  let priority: "hot" | "warm" | "cold";
  if (score >= 50) {
    priority = "hot";
  } else if (score >= 25) {
    priority = "warm";
  } else {
    priority = "cold";
  }

  return { priority, factors };
};

// Submit lead to n8n webhook
export const submitLead = async (
  lead: LeadData,
  source: Partial<LeadSource> = {}
): Promise<{ success: boolean; error?: string }> => {
  // Check if webhook is enabled
  if (!WEBHOOK_CONFIG.enabled || !WEBHOOK_CONFIG.url) {
    console.log("Webhook disabled or URL not configured. Lead data:", lead);
    return { success: true }; // Return success in dev mode
  }

  try {
    // Get URL parameters for UTM tracking
    const urlParams = new URLSearchParams(window.location.search);
    
    const fullSource: LeadSource = {
      page: window.location.pathname,
      cta: source.cta || "form_submission",
      utm_source: source.utm_source || urlParams.get("utm_source") || undefined,
      utm_medium: source.utm_medium || urlParams.get("utm_medium") || undefined,
      utm_campaign: source.utm_campaign || urlParams.get("utm_campaign") || undefined,
      referrer: document.referrer || undefined,
    };

    const context: LeadContext = {
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      sessionId: getSessionId(),
    };

    const score = calculateLeadScore(lead, fullSource);

    const payload: WebhookPayload = {
      lead,
      source: fullSource,
      context,
      score,
    };

    const response = await axios.post(
      WEBHOOK_CONFIG.url,
      payload,
      {
        headers: WEBHOOK_CONFIG.headers,
        timeout: WEBHOOK_CONFIG.timeout || 10000,
      }
    );

    if (response.status >= 200 && response.status < 300) {
      return { success: true };
    } else {
      throw new Error(`Webhook returned status ${response.status}`);
    }
  } catch (error) {
    console.error("Error submitting lead to webhook:", error);
    
    // Queue for retry if offline
    queueLeadForRetry(lead, source);
    
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
};

// Queue lead for retry if submission fails
const queueLeadForRetry = (lead: LeadData, source: Partial<LeadSource>) => {
  try {
    const queue = JSON.parse(localStorage.getItem("lead_retry_queue") || "[]");
    queue.push({
      lead,
      source,
      timestamp: Date.now(),
    });
    localStorage.setItem("lead_retry_queue", JSON.stringify(queue));
  } catch (error) {
    console.error("Error queuing lead for retry:", error);
  }
};

// Retry failed leads (call this on app load or periodically)
export const retryFailedLeads = async () => {
  try {
    const queue = JSON.parse(localStorage.getItem("lead_retry_queue") || "[]");
    if (queue.length === 0) return;

    const successfulSubmissions: number[] = [];

    for (let i = 0; i < queue.length; i++) {
      const { lead, source } = queue[i];
      const result = await submitLead(lead, source);
      if (result.success) {
        successfulSubmissions.push(i);
      }
    }

    // Remove successfully submitted leads from queue
    if (successfulSubmissions.length > 0) {
      const newQueue = queue.filter((_: any, index: number) => !successfulSubmissions.includes(index));
      localStorage.setItem("lead_retry_queue", JSON.stringify(newQueue));
    }
  } catch (error) {
    console.error("Error retrying failed leads:", error);
  }
};

// Track CTA click
export const trackCTAClick = async (ctaName: string, ctaType: string) => {
  if (!WEBHOOK_CONFIG.enabled || !WEBHOOK_CONFIG.trackingUrl) return;

  try {
    await axios.post(
      WEBHOOK_CONFIG.trackingUrl,
      {
        event: "cta_click",
        cta_name: ctaName,
        cta_type: ctaType,
        page: window.location.pathname,
        timestamp: new Date().toISOString(),
        session_id: getSessionId(),
      },
      {
        headers: WEBHOOK_CONFIG.headers,
        timeout: 5000,
      }
    );
  } catch (error) {
    console.error("Error tracking CTA click:", error);
  }
};

// Track call attempt
export const trackCallAttempt = async (phoneNumber: string, source: string) => {
  if (!WEBHOOK_CONFIG.enabled || !WEBHOOK_CONFIG.trackingUrl) return;

  try {
    await axios.post(
      WEBHOOK_CONFIG.trackingUrl,
      {
        event: "call_attempt",
        phone_number: phoneNumber,
        source,
        page: window.location.pathname,
        timestamp: new Date().toISOString(),
        session_id: getSessionId(),
      },
      {
        headers: WEBHOOK_CONFIG.headers,
        timeout: 5000,
      }
    );
  } catch (error) {
    console.error("Error tracking call attempt:", error);
  }
};

