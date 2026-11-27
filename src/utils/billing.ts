const BILLING_BASE_URL = 'https://billing.demuregram.com';

export interface PlanRateLimits {
  burstPerMin: number;
  monthlyQuota: number;
  quotaUnit: string;
}

export interface AdminEntitlementSummary {
  email: string | null;
  planSlug: string;
  planName: string;
  tier: string;
  status: string;
  adsEnabled: boolean;
  adminLifetime: boolean;
  limits: PlanRateLimits;
}

export async function fetchEntitlementSummary(
  email: string,
  app = 'librechat',
): Promise<AdminEntitlementSummary | null> {
  const params = new URLSearchParams({ email: email.trim().toLowerCase(), app });
  try {
    const response = await fetch(`${BILLING_BASE_URL}/api/entitlements?${params.toString()}`);
    if (!response.ok) {
      return null;
    }
    return (await response.json()) as AdminEntitlementSummary;
  } catch {
    return null;
  }
}
