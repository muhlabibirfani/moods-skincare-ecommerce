export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(value);
}

export function cn(...classes: (string | undefined | boolean)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function getProductRecommendations(
  skinType: string,
  concern: string,
  budget: number
): string[] {
  const baseRecommendations: { [key: string]: string[] } = {
    'oily-acne': ['product-3', 'product-1', 'product-6'],
    'dry-aging': ['product-2', 'product-4', 'product-5'],
    'combination-dull': ['product-2', 'product-5', 'product-1'],
    'sensitive-acne': ['product-1', 'product-3', 'product-6'],
    'dry-dull': ['product-2', 'product-5', 'product-6'],
    'oily-pori': ['product-3', 'product-5', 'product-6'],
    'normal-aging': ['product-4', 'product-2', 'product-6'],
  };

  const key = `${skinType}-${concern}`;
  const recommendations = baseRecommendations[key] || ['product-1', 'product-2', 'product-5'];

  if (budget <= 100000) {
    return recommendations.filter((id) => id === 'product-1').concat(['product-1']).slice(0, 2);
  }

  return recommendations;
}

/**
 * Validate BPOM number format
 * Valid format: NA followed by 11 digits (e.g., NA18211240001)
 * Reference: Indonesian BPOM number format
 */
export function isValidBPOMNumber(bpomNumber: string): boolean {
  const bpomRegex = /^NA\d{11}$/;
  return bpomRegex.test(bpomNumber);
}

/**
 * Format BPOM number for display
 * Example: NA18211240001 -> NA 18211240001
 */
export function formatBPOMNumber(bpomNumber: string): string {
  if (!isValidBPOMNumber(bpomNumber)) {
    return bpomNumber;
  }
  return `${bpomNumber.slice(0, 2)} ${bpomNumber.slice(2)}`;
}

/**
 * Get BPOM verification URL for manual checking
 */
export function getBPOMVerificationURL(): string {
  return 'https://cekbpom.pom.go.id';
}
