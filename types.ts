export interface QuoteItem {
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
}

export interface SupplierQuote {
  id: string;
  supplierName: string;
  email: string;
  phone: string;
  subtotal: number;
  taxesAmount: number;
  taxesDescription: string;
  totalAmount: number;
  deliveryTime: string; // e.g., "5 dias"
  paymentTerms: string; // e.g., "30/60 dias"
  items: QuoteItem[];
  isRecommended?: boolean;
}

export interface AnalysisResult {
  quoteCount: number;
  supplierCount: number;
  lowestValue: number;
  averageValue: number;
  quotes: SupplierQuote[];
  recommendation: {
    supplierId: string;
    supplierName: string;
    reasoning: string;
    potentialSavings: number;
    savingsPercentage: number;
  };
  considerations: string[];
}
