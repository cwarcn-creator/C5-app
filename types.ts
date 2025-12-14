

export type ProductCategory = 'Stones' | 'Materials';

export type StoneCategory = 'Marble' | 'Granite';
// Updated to match specific Arabic requirements: Slab (طاولات), Tiles (ترابيع), Strip (شرائح)
export type StoneForm = 'Slab' | 'Tiles' | 'Strip'; 
export type MaterialType = 'Adhesives' | 'Tools' | 'Consumables' | 'General';

export interface Customer {
  id: string;
  name: string;
  phone: string;
  address?: string;
  balance: number; // Positive means they owe us money (Debit)
}

export interface Supplier {
  id: string;
  name: string;
  phone?: string;
  address?: string;
  balance: number; // Positive means we owe them money (Credit)
}

export type TransactionType = 'receipt' | 'payment' | 'expense';
export type ExpenseCategory = 'Salaries' | 'Rent' | 'Electricity' | 'Maintenance' | 'Hospitality' | 'Other' | 'PurchaseOverhead' | 'StaffAdvance';

export interface Transaction {
  id: string;
  type: TransactionType;
  date: string;
  amount: number;
  description?: string;
  
  // For Receipts/Payments
  partnerId?: string; // CustomerID or SupplierID
  partnerType?: 'Customer' | 'Supplier';
  
  // For Expenses
  expenseCategory?: ExpenseCategory;
  invoiceId?: string; // Link to purchase invoice if applicable
}

export interface InventoryItem {
  id: string;
  sku: string; // Auto-generated: STN-1001
  category: ProductCategory; 
  name: string;
  
  // Specifics
  stoneCategory?: StoneCategory; // Marble or Granite
  stoneForm?: StoneForm; 
  materialType?: MaterialType; // Optional now

  // Dimensions (For Stones)
  length?: number; 
  width?: number; 
  
  count: number; 
  totalSqM?: number; // Calculated for stones
  
  // Costing & Pricing
  purchasePrice: number; // Base price from supplier
  overheadCost: number; // Transport, customs, etc.
  finalCost: number; // (Purchase + Overhead) - Per Unit (SqM or Piece)
  sellPrice: number; // Proposed selling price
  
  totalValue: number; // Asset Value (Final Cost * Quantity)
}

export interface PurchaseItem {
  id: string; // Temporary ID for UI
  category: ProductCategory;
  name: string;
  
  // Stone Specifics
  stoneCategory?: StoneCategory;
  stoneForm?: StoneForm;
  length?: number;
  width?: number;
  
  // Material Specifics
  materialType?: MaterialType;

  count: number;
  
  // Cost Input
  basePrice: number; // Input
  
  // Calculated
  totalSqM?: number;
  finalCostPerUnit: number; // Now equals basePrice
  suggestedSellPrice: number; // Input
  totalRowCost: number; // The cost to the factory for this line (Base * Qty)
}

export interface InvoiceExpense {
  id: string;
  description: string;
  amount: number;
}

export type PaymentType = 'Cash' | 'Credit' | 'Partial';
export type InvoiceStatus = 'draft' | 'confirmed';

export interface PurchaseInvoice {
  id: string; // Auto increment ID
  status: InvoiceStatus; // Draft vs Confirmed
  supplierId?: string; // Link to supplier
  supplierName: string;
  date: string;
  items: PurchaseItem[];
  expenses: InvoiceExpense[]; // New global expenses list
  
  // Financials
  totalGoodsValue: number; // Bill Amount (Base Price * Qty) - Owed to Supplier
  totalExpensesValue: number; // Total of expenses array - Paid from Treasury
  totalAmount: number; // Grand Total (Goods + Expenses)
  paidAmount: number; // Paid to Supplier
  remainingAmount: number; // Remaining Debt to Supplier (Goods - Paid)
  paymentType: PaymentType;
  notes?: string;
}

// --- Labor Services ---
export type LaborCalculationType = 'linear' | 'square' | 'perimeter'; // طولية، مربعة، محيطية

export interface LaborService {
  id: string;
  name: string;
  type: LaborCalculationType;
  price: number;
  craftsmanShare: number;
  targetMaterial?: 'Marble' | 'Granite'; // New field
}

export interface PerimeterConfig {
  lengthEnabled?: boolean;
  lengthSides: 0 | 1 | 2;
  lengthDir?: 'Right' | 'Left';
  widthEnabled?: boolean;
  widthSides: 0 | 1 | 2;
  widthDir?: 'Right' | 'Left';
}

export interface AppliedService {
  serviceId: string;
  name: string;
  type: LaborCalculationType;
  price: number; // Price per unit
  totalCost: number; // Total for this measurement row
  config?: PerimeterConfig; // Configuration for perimeter logic
}

export interface ItemMeasurement {
  id: number;
  length: number;
  width: number;
  count: number;
  sqM: number;
  services?: AppliedService[]; // Applied labor services
  servicesTotal?: number; // Total cost of services for this row
}

export interface InvoiceLineItem {
  id: string;
  inventoryItemId: string;
  sku: string;
  name: string;
  category: ProductCategory;
  stoneCategory?: StoneCategory; // Added for filtering
  length?: number;
  width?: number;
  count: number;
  totalSqM?: number; 
  cost: number; // Cost per unit at the time of sale (for profit calc)
  price: number; // Sell price (editable)
  total: number;
  description?: string; // Aggregated dimension details (e.g., "100x30(5), 50x50(2)")
  measurements?: ItemMeasurement[]; // Detailed list of dimensions for this item
}

export interface Invoice {
  id: string;
  status: InvoiceStatus; // Draft vs Confirmed
  customerId: string;
  customerName: string;
  date: string; 
  items: InvoiceLineItem[];
  
  // Financials
  subTotal: number;
  discount: number;
  totalAmount: number;
  paidAmount: number;
  remainingAmount: number;
  paymentType: PaymentType;
  notes?: string;
}

export interface ProductionOutputItem {
  id: string;
  name: string;
  stoneForm: StoneForm;
  length: number;
  width: number;
  count: number;
  totalSqM: number;
  suggestedSellPrice: number;
}

export interface ProductionOrder {
  id: string;
  date: string;
  inputItemName: string;
  inputCount: number;
  inputTotalValue: number; // Value of raw material used
  outputs: { name: string, count: number, totalSqM: number }[];
  operationalCost: number;
  totalCost: number; // Input Value + Operational
  wastePercentage: number;
  newCostPerSqM: number;
  status: 'completed';
}

// --- WORK ORDERS (Automated from Sales) ---
export type WorkOrderStatus = 'pending' | 'in_progress' | 'completed';

export interface WorkOrderSummary {
  totalCuttingMeters?: number; // Kept for fallback, but new fields are preferred
  marbleCuttingMeters: number;
  graniteCuttingMeters: number;
  marbleServices: { serviceName: string, quantity: number, unit: string }[];
  graniteServices: { serviceName: string, quantity: number, unit: string }[];
}

export interface WorkOrder {
  id: string;
  invoiceId: string;
  customerName: string;
  date: string;
  status: WorkOrderStatus;
  items: {
    itemName: string;
    measurements: ItemMeasurement[];
  }[];
  summary: WorkOrderSummary;
  craftsmanId?: string;
  craftsmanShareApplied?: number;
}

// --- EMPLOYEES & LABOR ---
export type PayPeriod = 'monthly' | 'weekly' | 'daily';
export type EmployeeType = 'employee' | 'craftsman';
export type StaffTransactionType = 'salary_accrual' | 'commission' | 'loan_taken' | 'wage_payment' | 'loan_repayment' | 'opening_balance';

export interface TransactionHistoryItem {
  date: string;
  type: StaffTransactionType;
  description: string;
  amount: number;
}

export interface Employee {
  id: string;
  name: string;
  type: EmployeeType;
  role: string;
  salary?: number;
  payPeriod?: PayPeriod;
  lastPayDate?: string;
  balance: number; // Amount owed to them
  history: TransactionHistoryItem[];
}

export type ThemeColor = 'blue' | 'red' | 'green' | 'purple' | 'orange';

export interface AppSettings {
  darkMode: boolean;
  themeColor: ThemeColor;
  currency: string;
}