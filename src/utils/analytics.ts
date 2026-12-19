export type TelemetryEventName =
  | 'chapter_reach'
  | 'exhibit_open'
  | 'resume_download'
  | 'folded_corner_open'
  | 'linkedin_click'
  | 'email_click'
  | 'ending_response'
  | 'report_request';

export interface TelemetryEvent {
  name: TelemetryEventName;
  detail?: string;
  timestamp: number;
}

/**
 * Privacy-conscious measurement interface.
 * - Local session metrics (active time, chapters reached, exhibits opened) stay strictly in-browser for the Attention Receipt and are NEVER transmitted.
 * - External analytics remain inactive unless consent is granted AND a measurement endpoint is configured.
 */
class ConsentAwareAnalytics {
  private consentGranted = false;
  private eventLog: TelemetryEvent[] = [];

  public setConsent(granted: boolean) {
    this.consentGranted = granted;
  }

  public hasConsent(): boolean {
    return this.consentGranted;
  }

  public track(name: TelemetryEventName, detail?: string) {
    const evt: TelemetryEvent = { name, detail, timestamp: Date.now() };
    this.eventLog.push(evt);
    if (!this.consentGranted) return;
    // Integration hook: when GA4/Plausible credentials are configured in production, dispatch here.
  }

  public getSessionSummary() {
    return {
      consentGranted: this.consentGranted,
      localEventsCount: this.eventLog.length,
    };
  }
}

export const analytics = new ConsentAwareAnalytics();
