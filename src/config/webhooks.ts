// Webhook Configuration
// Easy setup for form submissions

export const WEBHOOK_CONFIG = {
  // Set to true when you're ready to connect to a webhook
  enabled: false,
  
  // Add your webhook URL here (n8n, Zapier, Make.com, etc.)
  url: '',
  
  // HTTP method
  method: 'POST' as const,
  
  // Request headers
  headers: {
    'Content-Type': 'application/json',
  },
};

// Form submission data structure
export interface FormSubmission {
  name: string;
  phone: string;
  email: string;
  zipCode: string;
  message: string;
  timestamp: string;
  source: string;
}

// Submit form data to webhook
export async function submitToWebhook(data: FormSubmission): Promise<boolean> {
  if (!WEBHOOK_CONFIG.enabled || !WEBHOOK_CONFIG.url) {
    // When webhook is disabled, just log and return success
    console.log('Form submission (webhook disabled):', data);
    return true;
  }

  try {
    const response = await fetch(WEBHOOK_CONFIG.url, {
      method: WEBHOOK_CONFIG.method,
      headers: WEBHOOK_CONFIG.headers,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return true;
  } catch (error) {
    console.error('Webhook submission error:', error);
    return false;
  }
}

