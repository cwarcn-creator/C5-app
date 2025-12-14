
import { ThemeColor, InventoryItem, Customer, Supplier, Transaction, Invoice, PurchaseInvoice, LaborService, Employee, PayPeriod, InvoiceLineItem, PurchaseItem, WorkOrder, WorkOrderStatus } from "./types";

export const THEME_COLORS: Record<ThemeColor, { primary: string; name: string }> = {
  blue: { primary: '37 99 235', name: 'أزرق أساسي' }, // #2563eb
  red: { primary: '220 38 38', name: 'أحمر قرمزي' },
  green: { primary: '22 163 74', name: 'أخضر غابة' },
  purple: { primary: '147 51 234', name: 'بنفسجي ملكي' },
  orange: { primary: '234 88 12', name: 'برتقالي غروب' },
};

export const SUPPORTED_CURRENCIES = [
  { code: 'LYD', name: 'دينار ليبي' },
  { code: 'USD', name: 'دولار أمريكي' },
  { code: 'SAR', name: 'ريال سعودي' },
  { code: 'AED', name: 'درهم إماراتي' },
  { code: 'EGP', name: 'جنيه مصري' },
  { code: 'EUR', name: 'يورو' },
];

export const EXPENSE_CATEGORIES = [
  { id: 'Salaries', label: 'رواتب وأجور' },
  { id: 'StaffAdvance', label: 'سلف وعُهد' },
  { id: 'Rent', label: 'إيجار' },
  { id: 'Electricity', label: 'كهرباء ومياه' },
  { id: 'Maintenance', label: 'صيانة وتشغيل' },
  { id: 'Hospitality', label: 'ضيافة ونثريات' },
  { id: 'Other', label: 'مصروفات أخرى' },
];

// --- MOCK DATA FOR TESTING ---

export const INITIAL_INVENTORY: InventoryItem[] = [
  // --- EXISTING ITEMS ---
  { id: 'inv-1', sku: 'STN-1001', category: 'Stones', name: 'رخام كرارة إيطالي', stoneCategory: 'Marble', stoneForm: 'Slab', length: 260, width: 170, count: 12, totalSqM: 53.04, purchasePrice: 110, overheadCost: 15, finalCost: 125, sellPrice: 180, totalValue: 6630 },
  { id: 'inv-2', sku: 'STN-1002', category: 'Stones', name: 'جرانيت جالاكسي هندي', stoneCategory: 'Granite', stoneForm: 'Tiles', length: 60, width: 60, count: 200, totalSqM: 72, purchasePrice: 90, overheadCost: 20, finalCost: 110, sellPrice: 160, totalValue: 7920 },
  { id: 'inv-3', sku: 'STN-1003', category: 'Stones', name: 'تريستا بيج', stoneCategory: 'Marble', stoneForm: 'Slab', length: 240, width: 160, count: 5, totalSqM: 19.2, purchasePrice: 60, overheadCost: 10, finalCost: 70, sellPrice: 100, totalValue: 1344 },
  { id: 'inv-4', sku: 'MAT-2001', category: 'Materials', name: 'مادة لاصقة (جولي)', materialType: 'Adhesives', count: 45, purchasePrice: 20, overheadCost: 2, finalCost: 22, sellPrice: 35, totalValue: 990 },
  { id: 'inv-5', sku: 'MAT-2002', category: 'Materials', name: 'أسطوانة قص 14 بوصة', materialType: 'Tools', count: 8, purchasePrice: 150, overheadCost: 10, finalCost: 160, sellPrice: 220, totalValue: 1280 },

  // --- NEW STONES (20) ---
  { id: 'stn-4', sku: 'STN-1004', category: 'Stones', name: 'إمبيرادور غامق', stoneCategory: 'Marble', stoneForm: 'Slab', length: 270, width: 180, count: 8, totalSqM: 38.88, purchasePrice: 140, overheadCost: 20, finalCost: 160, sellPrice: 240, totalValue: 6220.8 },
  { id: 'stn-5', sku: 'STN-1005', category: 'Stones', name: 'ترافرتين بيج', stoneCategory: 'Marble', stoneForm: 'Slab', length: 240, width: 120, count: 20, totalSqM: 57.6, purchasePrice: 90, overheadCost: 15, finalCost: 105, sellPrice: 150, totalValue: 6048 },
  { id: 'stn-6', sku: 'STN-1006', category: 'Stones', name: 'روزا برتغالي', stoneCategory: 'Marble', stoneForm: 'Slab', length: 260, width: 160, count: 10, totalSqM: 41.6, purchasePrice: 120, overheadCost: 15, finalCost: 135, sellPrice: 190, totalValue: 5616 },
  { id: 'stn-7', sku: 'STN-1007', category: 'Stones', name: 'جرانيت دبل بلاك', stoneCategory: 'Granite', stoneForm: 'Slab', length: 280, width: 190, count: 15, totalSqM: 79.8, purchasePrice: 180, overheadCost: 25, finalCost: 205, sellPrice: 280, totalValue: 16359 },
  { id: 'stn-8', sku: 'STN-1008', category: 'Stones', name: 'جرانيت فيردي', stoneCategory: 'Granite', stoneForm: 'Slab', length: 290, width: 185, count: 5, totalSqM: 26.82, purchasePrice: 160, overheadCost: 20, finalCost: 180, sellPrice: 250, totalValue: 4827.6 },
  { id: 'stn-9', sku: 'STN-1009', category: 'Stones', name: 'أبيض موغلا', stoneCategory: 'Marble', stoneForm: 'Tiles', length: 60, width: 30, count: 500, totalSqM: 90, purchasePrice: 40, overheadCost: 5, finalCost: 45, sellPrice: 70, totalValue: 4050 },
  { id: 'stn-10', sku: 'STN-1010', category: 'Stones', name: 'صني المنيا', stoneCategory: 'Marble', stoneForm: 'Tiles', length: 40, width: 40, count: 1000, totalSqM: 160, purchasePrice: 25, overheadCost: 5, finalCost: 30, sellPrice: 45, totalValue: 4800 },
  { id: 'stn-11', sku: 'STN-1011', category: 'Stones', name: 'سيلفيا مصري', stoneCategory: 'Marble', stoneForm: 'Strip', length: 30, width: 60, count: 300, totalSqM: 54, purchasePrice: 30, overheadCost: 5, finalCost: 35, sellPrice: 55, totalValue: 1890 },
  { id: 'stn-12', sku: 'STN-1012', category: 'Stones', name: 'جرانيت حلايب', stoneCategory: 'Granite', stoneForm: 'Tiles', length: 60, width: 60, count: 150, totalSqM: 54, purchasePrice: 50, overheadCost: 10, finalCost: 60, sellPrice: 85, totalValue: 3240 },
  { id: 'stn-13', sku: 'STN-1013', category: 'Stones', name: 'جرانيت جندولا', stoneCategory: 'Granite', stoneForm: 'Strip', length: 30, width: 10, count: 400, totalSqM: 12, purchasePrice: 45, overheadCost: 5, finalCost: 50, sellPrice: 75, totalValue: 600 },
  { id: 'stn-14', sku: 'STN-1014', category: 'Stones', name: 'بتشينو كلاسيك', stoneCategory: 'Marble', stoneForm: 'Slab', length: 255, width: 165, count: 6, totalSqM: 25.24, purchasePrice: 100, overheadCost: 15, finalCost: 115, sellPrice: 160, totalValue: 2902.6 },
  { id: 'stn-15', sku: 'STN-1015', category: 'Stones', name: 'ستاتواريو فيناتو', stoneCategory: 'Marble', stoneForm: 'Slab', length: 280, width: 180, count: 3, totalSqM: 15.12, purchasePrice: 400, overheadCost: 50, finalCost: 450, sellPrice: 700, totalValue: 6804 },
  { id: 'stn-16', sku: 'STN-1016', category: 'Stones', name: 'بورتورو جولد', stoneCategory: 'Marble', stoneForm: 'Slab', length: 240, width: 150, count: 4, totalSqM: 14.4, purchasePrice: 250, overheadCost: 30, finalCost: 280, sellPrice: 450, totalValue: 4032 },
  { id: 'stn-17', sku: 'STN-1017', category: 'Stones', name: 'بلو بيرل نرويجي', stoneCategory: 'Granite', stoneForm: 'Slab', length: 275, width: 175, count: 7, totalSqM: 33.68, purchasePrice: 220, overheadCost: 30, finalCost: 250, sellPrice: 350, totalValue: 8420 },
  { id: 'stn-18', sku: 'STN-1018', category: 'Stones', name: 'كشمير وايت', stoneCategory: 'Granite', stoneForm: 'Tiles', length: 60, width: 30, count: 250, totalSqM: 45, purchasePrice: 110, overheadCost: 15, finalCost: 125, sellPrice: 180, totalValue: 5625 },
  { id: 'stn-19', sku: 'STN-1019', category: 'Stones', name: 'تاني براون', stoneCategory: 'Granite', stoneForm: 'Slab', length: 290, width: 180, count: 12, totalSqM: 62.64, purchasePrice: 130, overheadCost: 20, finalCost: 150, sellPrice: 210, totalValue: 9396 },
  { id: 'stn-20', sku: 'STN-1020', category: 'Stones', name: 'سيربجينت', stoneCategory: 'Marble', stoneForm: 'Slab', length: 260, width: 150, count: 9, totalSqM: 35.1, purchasePrice: 85, overheadCost: 10, finalCost: 95, sellPrice: 140, totalValue: 3334.5 },
  { id: 'stn-21', sku: 'STN-1021', category: 'Stones', name: 'تريستا رمادي', stoneCategory: 'Marble', stoneForm: 'Tiles', length: 40, width: 40, count: 600, totalSqM: 96, purchasePrice: 55, overheadCost: 10, finalCost: 65, sellPrice: 90, totalValue: 6240 },
  { id: 'stn-22', sku: 'STN-1022', category: 'Stones', name: 'جلالة فص', stoneCategory: 'Marble', stoneForm: 'Strip', length: 30, width: 60, count: 200, totalSqM: 36, purchasePrice: 28, overheadCost: 5, finalCost: 33, sellPrice: 50, totalValue: 1188 },
  { id: 'stn-23', sku: 'STN-1023', category: 'Stones', name: 'رويال كريم', stoneCategory: 'Marble', stoneForm: 'Slab', length: 250, width: 160, count: 11, totalSqM: 44, purchasePrice: 95, overheadCost: 15, finalCost: 110, sellPrice: 160, totalValue: 4840 },

  // --- NEW MATERIALS (20) ---
  { id: 'mat-6', sku: 'MAT-2006', category: 'Materials', name: 'ديسك قص 16 بوصة', materialType: 'Tools', count: 10, purchasePrice: 180, overheadCost: 15, finalCost: 195, sellPrice: 250, totalValue: 1950 },
  { id: 'mat-7', sku: 'MAT-2007', category: 'Materials', name: 'ديسك قص 9 بوصة (صاروخ)', materialType: 'Tools', count: 50, purchasePrice: 35, overheadCost: 5, finalCost: 40, sellPrice: 60, totalValue: 2000 },
  { id: 'mat-8', sku: 'MAT-2008', category: 'Materials', name: 'ديسك قص 4.5 بوصة', materialType: 'Tools', count: 100, purchasePrice: 15, overheadCost: 2, finalCost: 17, sellPrice: 25, totalValue: 1700 },
  { id: 'mat-9', sku: 'MAT-2009', category: 'Materials', name: 'أحجار جلي رقم 60', materialType: 'Consumables', count: 200, purchasePrice: 5, overheadCost: 1, finalCost: 6, sellPrice: 10, totalValue: 1200 },
  { id: 'mat-10', sku: 'MAT-2010', category: 'Materials', name: 'أحجار جلي رقم 120', materialType: 'Consumables', count: 200, purchasePrice: 5, overheadCost: 1, finalCost: 6, sellPrice: 10, totalValue: 1200 },
  { id: 'mat-11', sku: 'MAT-2011', category: 'Materials', name: 'أحجار جلي رقم 220', materialType: 'Consumables', count: 150, purchasePrice: 6, overheadCost: 1, finalCost: 7, sellPrice: 12, totalValue: 1050 },
  { id: 'mat-12', sku: 'MAT-2012', category: 'Materials', name: 'أحجار جلي رقم 320', materialType: 'Consumables', count: 150, purchasePrice: 6, overheadCost: 1, finalCost: 7, sellPrice: 12, totalValue: 1050 },
  { id: 'mat-13', sku: 'MAT-2013', category: 'Materials', name: 'ملح تلميع (أوكساليك)', materialType: 'Consumables', count: 25, purchasePrice: 40, overheadCost: 5, finalCost: 45, sellPrice: 70, totalValue: 1125 },
  { id: 'mat-14', sku: 'MAT-2014', category: 'Materials', name: 'شمع تلميع إيطالي', materialType: 'Consumables', count: 30, purchasePrice: 55, overheadCost: 5, finalCost: 60, sellPrice: 90, totalValue: 1800 },
  { id: 'mat-15', sku: 'MAT-2015', category: 'Materials', name: 'غراء رخام شفاف (كيلو)', materialType: 'Adhesives', count: 60, purchasePrice: 18, overheadCost: 2, finalCost: 20, sellPrice: 30, totalValue: 1200 },
  { id: 'mat-16', sku: 'MAT-2016', category: 'Materials', name: 'غراء رخام بيج (كيلو)', materialType: 'Adhesives', count: 80, purchasePrice: 16, overheadCost: 2, finalCost: 18, sellPrice: 28, totalValue: 1440 },
  { id: 'mat-17', sku: 'MAT-2017', category: 'Materials', name: 'غراء رخام أبيض (كيلو)', materialType: 'Adhesives', count: 40, purchasePrice: 17, overheadCost: 2, finalCost: 19, sellPrice: 29, totalValue: 760 },
  { id: 'mat-18', sku: 'MAT-2018', category: 'Materials', name: 'مصلب غراء (عبوة)', materialType: 'Adhesives', count: 100, purchasePrice: 3, overheadCost: 0.5, finalCost: 3.5, sellPrice: 5, totalValue: 350 },
  { id: 'mat-19', sku: 'MAT-2019', category: 'Materials', name: 'سلك جلي (ليف)', materialType: 'Consumables', count: 50, purchasePrice: 8, overheadCost: 1, finalCost: 9, sellPrice: 15, totalValue: 450 },
  { id: 'mat-20', sku: 'MAT-2020', category: 'Materials', name: 'قفازات حماية (دزينة)', materialType: 'General', count: 20, purchasePrice: 12, overheadCost: 1, finalCost: 13, sellPrice: 20, totalValue: 260 },
  { id: 'mat-21', sku: 'MAT-2021', category: 'Materials', name: 'نظارات حماية', materialType: 'General', count: 15, purchasePrice: 10, overheadCost: 1, finalCost: 11, sellPrice: 18, totalValue: 165 },
  { id: 'mat-22', sku: 'MAT-2022', category: 'Materials', name: 'كمامات غبار (علبة)', materialType: 'General', count: 10, purchasePrice: 20, overheadCost: 2, finalCost: 22, sellPrice: 35, totalValue: 220 },
  { id: 'mat-23', sku: 'MAT-2023', category: 'Materials', name: 'شريط قياس 5 متر', materialType: 'Tools', count: 12, purchasePrice: 8, overheadCost: 1, finalCost: 9, sellPrice: 15, totalValue: 108 },
  { id: 'mat-24', sku: 'MAT-2024', category: 'Materials', name: 'قلم علام (علبة)', materialType: 'Consumables', count: 5, purchasePrice: 15, overheadCost: 1, finalCost: 16, sellPrice: 25, totalValue: 80 },
  { id: 'mat-25', sku: 'MAT-2025', category: 'Materials', name: 'إيبوكسي معالجة (طقم)', materialType: 'Adhesives', count: 8, purchasePrice: 80, overheadCost: 10, finalCost: 90, sellPrice: 140, totalValue: 720 },
];

export const INITIAL_CUSTOMERS: Customer[] = [
  { id: 'cust-1', name: 'شركة الإعمار الهندسية', phone: '0911234567', balance: 2500 },
  { id: 'cust-2', name: 'علي محمود', phone: '0929876543', balance: 0 },
  { id: 'cust-3', name: 'مكتب النور للديكور', phone: '0915554433', balance: 750 },
  { id: 'cust-4', name: 'ورشة المستقبل للرخام', phone: '0918765432', balance: -1200 },
  { id: 'cust-5', name: 'خالد إبراهيم للمقاولات', phone: '0923456789', balance: 5600 },
  { id: 'cust-6', name: 'مشاريع الواحة', phone: '0911122334', balance: 0 },
  { id: 'cust-7', name: 'شركة البناء الحديث', phone: '0912233445', balance: 8900 },
  { id: 'cust-8', name: 'مؤسسة الأمانة للمقاولات', phone: '0923344556', balance: 0 },
  { id: 'cust-9', name: 'المهندس سالم الفيتوري', phone: '0914455667', balance: 1250 },
  { id: 'cust-10', name: 'مجموعة أبراج ليبيا', phone: '0925566778', balance: -300 },
  { id: 'cust-11', name: 'ورشة المدينة للرخام', phone: '0916677889', balance: 4500 },
  { id: 'cust-12', name: 'بيت الخبرة للديكور', phone: '0927788990', balance: 200 },
  { id: 'cust-13', name: 'شركة الساحل للتطوير', phone: '0918899001', balance: 11200 },
  { id: 'cust-14', name: 'مقاولات طرابلس الكبرى', phone: '0929900112', balance: 0 },
  { id: 'cust-15', name: 'أحمد بن علي', phone: '0910011223', balance: 600 }
];

export const INITIAL_SUPPLIERS: Supplier[] = [
  { id: 'supp-1', name: 'شركة الجبل للأحجار', phone: '0910001111', balance: 15000 },
  { id: 'supp-2', name: 'مؤسسة الاستيراد الأولى', phone: '0922223333', balance: 0 },
  { id: 'supp-3', name: 'الشركة الدولية للمواد', phone: '0924455667', balance: 0 },
  { id: 'supp-4', name: 'مستورد الرخام التركي', phone: '0919988776', balance: 8500 },
  { id: 'supp-5', name: 'وكالة مواد البناء', phone: '0927654321', balance: -500 },
  { id: 'supp-6', name: 'وكالة الرخام الإيطالي', phone: '0916543210', balance: 22000 },
  { id: 'supp-7', name: 'مصنع الشرق للأحجار', phone: '0925432109', balance: 0 },
  { id: 'supp-8', name: 'مستوردات البحر المتوسط', phone: '0914321098', balance: 5000 },
  { id: 'supp-9', name: 'الشركة المتحدة للمواد', phone: '0923210987', balance: -1500 },
  { id: 'supp-10', name: 'مجموعة الواحة للتوريد', phone: '0912109876', balance: 17500 },
  { id: 'supp-11', name: 'تجار الجرانيت الدوليون', phone: '0921098765', balance: 0 },
  { id: 'supp-12', name: 'مؤسسة الصحراء للتجارة', phone: '0910987654', balance: 3200 },
  { id: 'supp-13', name: 'وكلاء مواد البناء', phone: '0929876543', balance: -800 },
  { id: 'supp-14', name: 'شركة التوريدات الفنية', phone: '0918765432', balance: 950 }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: 'tx-1', type: 'expense', amount: 500, date: new Date().toISOString().split('T')[0], expenseCategory: 'Electricity', description: 'فاتورة الكهرباء شهر 11' },
  { id: 'tx-2', type: 'payment', amount: 2000, date: new Date(Date.now() - 86400000).toISOString().split('T')[0], partnerId: 'supp-1', partnerType: 'Supplier', description: 'دفعة من الحساب' },
  { id: 'tx-3', type: 'receipt', amount: 1000, date: new Date(Date.now() - 172800000).toISOString().split('T')[0], partnerId: 'cust-1', partnerType: 'Customer', description: 'دفعة نقدية' }
];

export const INITIAL_LABOR_SERVICES: LaborService[] = [
    { id: 'ls-1', name: 'قص مستقيم', type: 'linear', price: 10, craftsmanShare: 4, targetMaterial: 'Granite' },
    { id: 'ls-2', name: 'جلي وتلميع رخام', type: 'square', price: 25, craftsmanShare: 10, targetMaterial: 'Marble' },
    { id: 'ls-3', name: 'برم (Bullnose)', type: 'perimeter', price: 18, craftsmanShare: 7 },
    { id: 'ls-4', name: 'شطف (Chamfer)', type: 'perimeter', price: 12, craftsmanShare: 5 },
];

const getDateAgo = (days: number) => new Date(Date.now() - days * 86400000).toISOString().split('T')[0];

// --- DATA GENERATOR HELPERS ---
const random = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

// Generate 20 Mock Draft Sales Invoices (15 items each)
const GENERATED_SALES_DRAFTS: Invoice[] = Array.from({ length: 20 }).map((_, i) => {
    const customer = random(INITIAL_CUSTOMERS);
    const date = new Date();
    date.setDate(date.getDate() - randomInt(0, 10)); // Recent dates

    const items: InvoiceLineItem[] = Array.from({ length: 15 }).map((_, j) => {
        const invItem = random(INITIAL_INVENTORY);
        const isStone = invItem.category === 'Stones';
        const count = randomInt(1, 5);
        const length = isStone ? randomInt(100, 300) : 0;
        const width = isStone ? randomInt(50, 150) : 0;
        const sqM = isStone ? (length * width * count) / 10000 : 0;
        const price = invItem.sellPrice;
        const total = Math.round(price * (isStone ? sqM : count));

        return {
            id: `MOCK-SALE-ITEM-${i}-${j}`,
            inventoryItemId: invItem.id,
            sku: invItem.sku,
            name: invItem.name,
            category: invItem.category,
            stoneCategory: invItem.stoneCategory,
            count: count,
            length: length,
            width: width,
            totalSqM: sqM,
            cost: invItem.finalCost,
            price: price,
            total: total,
            description: isStone ? `${length}x${width} (${count})` : '',
            measurements: isStone ? [{
                id: Date.now() + j,
                length, width, count, sqM, services: []
            }] : []
        };
    });

    const total = items.reduce((sum, item) => sum + item.total, 0);

    return {
        id: `DRAFT-SALE-${1000 + i}`,
        status: 'draft',
        customerId: customer.id,
        customerName: customer.name,
        date: date.toISOString().split('T')[0],
        items,
        subTotal: total,
        discount: 0,
        totalAmount: total,
        paidAmount: 0,
        remainingAmount: total,
        paymentType: 'Cash'
    };
});

// NEW: Generate 15 Confirmed Sales Invoices
const GENERATED_SALES_CONFIRMED: Invoice[] = Array.from({ length: 15 }).map((_, i) => {
    const customer = random(INITIAL_CUSTOMERS);
    const date = new Date();
    date.setDate(date.getDate() - randomInt(1, 60)); // Past 60 days

    const itemsCount = randomInt(3, 8);
    const items: InvoiceLineItem[] = Array.from({ length: itemsCount }).map((_, j) => {
        const invItem = random(INITIAL_INVENTORY);
        const isStone = invItem.category === 'Stones';
        const count = randomInt(1, 10);
        const length = isStone ? randomInt(100, 300) : 0;
        const width = isStone ? randomInt(50, 150) : 0;
        const sqM = isStone ? (length * width * count) / 10000 : 0;
        const price = invItem.sellPrice;
        const total = Math.round(price * (isStone ? sqM : count));

        return {
            id: `CONF-SALE-ITEM-${i}-${j}`,
            inventoryItemId: invItem.id,
            sku: invItem.sku,
            name: invItem.name,
            category: invItem.category,
            stoneCategory: invItem.stoneCategory,
            count: count,
            length: length,
            width: width,
            totalSqM: sqM,
            cost: invItem.finalCost,
            price: price,
            total: total,
            description: isStone ? `${length}x${width} (${count})` : '',
            measurements: isStone ? [{
                id: Date.now() + j,
                length, width, count, sqM, services: []
            }] : []
        };
    });

    const total = items.reduce((sum, item) => sum + item.total, 0);
    const isPaid = Math.random() > 0.3; // 70% fully paid
    const paidAmount = isPaid ? total : (Math.random() > 0.5 ? Math.round(total / 2) : 0);

    return {
        id: `INV-${5000 + i}`,
        status: 'confirmed',
        customerId: customer.id,
        customerName: customer.name,
        date: date.toISOString().split('T')[0],
        items,
        subTotal: total,
        discount: 0,
        totalAmount: total,
        paidAmount: paidAmount,
        remainingAmount: total - paidAmount,
        paymentType: paidAmount === total ? 'Cash' : (paidAmount === 0 ? 'Credit' : 'Partial')
    };
});

// Generate 20 Mock Draft Purchase Invoices (15 items each)
const GENERATED_PURCHASE_DRAFTS: PurchaseInvoice[] = Array.from({ length: 20 }).map((_, i) => {
    const supplier = random(INITIAL_SUPPLIERS);
    const date = new Date();
    date.setDate(date.getDate() - randomInt(0, 10));

    const items: PurchaseItem[] = Array.from({ length: 15 }).map((_, j) => {
        const invItem = random(INITIAL_INVENTORY);
        const isStone = invItem.category === 'Stones';
        const count = randomInt(10, 100);
        const length = isStone ? randomInt(200, 320) : 0;
        const width = isStone ? randomInt(120, 190) : 0;
        const sqM = isStone ? (length * width * count) / 10000 : 0;
        const basePrice = invItem.purchasePrice;
        const totalRowCost = Math.round(basePrice * (isStone ? sqM : count));

        return {
            id: `MOCK-PUR-ITEM-${i}-${j}`,
            category: invItem.category,
            name: invItem.name,
            stoneCategory: invItem.stoneCategory,
            stoneForm: invItem.stoneForm,
            length, width, count,
            totalSqM: sqM,
            basePrice: basePrice,
            finalCostPerUnit: basePrice,
            suggestedSellPrice: invItem.sellPrice,
            totalRowCost
        };
    });

    const total = items.reduce((sum, item) => sum + item.totalRowCost, 0);

    return {
        id: `DRAFT-PUR-${2000 + i}`,
        status: 'draft',
        supplierId: supplier.id,
        supplierName: supplier.name,
        date: date.toISOString().split('T')[0],
        items,
        expenses: [],
        totalGoodsValue: total,
        totalExpensesValue: 0,
        totalAmount: total,
        paidAmount: 0,
        remainingAmount: total,
        paymentType: 'Credit'
    };
});

// NEW: Generate 15 Confirmed Purchase Invoices
const GENERATED_PURCHASE_CONFIRMED: PurchaseInvoice[] = Array.from({ length: 15 }).map((_, i) => {
    const supplier = random(INITIAL_SUPPLIERS);
    const date = new Date();
    date.setDate(date.getDate() - randomInt(1, 60));

    const itemsCount = randomInt(5, 12);
    const items: PurchaseItem[] = Array.from({ length: itemsCount }).map((_, j) => {
        const invItem = random(INITIAL_INVENTORY);
        const isStone = invItem.category === 'Stones';
        const count = randomInt(20, 100);
        const length = isStone ? randomInt(200, 320) : 0;
        const width = isStone ? randomInt(120, 190) : 0;
        const sqM = isStone ? (length * width * count) / 10000 : 0;
        const basePrice = invItem.purchasePrice;
        const totalRowCost = Math.round(basePrice * (isStone ? sqM : count));

        return {
            id: `CONF-PUR-ITEM-${i}-${j}`,
            category: invItem.category,
            name: invItem.name,
            stoneCategory: invItem.stoneCategory,
            stoneForm: invItem.stoneForm,
            length, width, count,
            totalSqM: sqM,
            basePrice: basePrice,
            finalCostPerUnit: basePrice,
            suggestedSellPrice: invItem.sellPrice,
            totalRowCost
        };
    });

    const total = items.reduce((sum, item) => sum + item.totalRowCost, 0);
    const isPaid = Math.random() > 0.5;
    const paidAmount = isPaid ? total : 0;

    return {
        id: `PUR-${6000 + i}`,
        status: 'confirmed',
        supplierId: supplier.id,
        supplierName: supplier.name,
        date: date.toISOString().split('T')[0],
        items,
        expenses: [],
        totalGoodsValue: total,
        totalExpensesValue: 0,
        totalAmount: total,
        paidAmount: paidAmount,
        remainingAmount: total - paidAmount,
        paymentType: paidAmount === total ? 'Cash' : 'Credit'
    };
});

// Existing Confirmed Sales + Generated Drafts
export const INITIAL_SALES: Invoice[] = [
    { id: 'INV-1001', status: 'confirmed', customerId: 'cust-1', customerName: 'شركة الإعمار الهندسية', date: getDateAgo(1), items: [{ id: 'item-1', inventoryItemId: 'inv-2', sku: 'STN-1002', name: 'جرانيت جالاكسي هندي', category: 'Stones', stoneCategory: 'Granite', count: 10, totalSqM: 3.6, cost: 110, price: 160, total: 576, description: '60x60 (10)' }], subTotal: 576, discount: 0, totalAmount: 576, paidAmount: 0, remainingAmount: 576, paymentType: 'Credit' },
    { id: 'INV-1002', status: 'confirmed', customerId: 'cust-2', customerName: 'علي محمود', date: getDateAgo(0), items: [{ id: 'item-2', inventoryItemId: 'inv-1', sku: 'STN-1001', name: 'رخام كرارة إيطالي', category: 'Stones', stoneCategory: 'Marble', count: 2, totalSqM: 8.84, cost: 125, price: 180, total: 1591, description: '260x170 (2)' }], subTotal: 1591, discount: 91, totalAmount: 1500, paidAmount: 1500, remainingAmount: 0, paymentType: 'Cash' },
    ...GENERATED_SALES_DRAFTS,
    ...GENERATED_SALES_CONFIRMED
];

// Existing Confirmed Purchases + Generated Drafts
export const INITIAL_PURCHASES: PurchaseInvoice[] = [
    {
        id: 'PUR-2001',
        status: 'confirmed',
        supplierId: 'supp-1',
        supplierName: 'شركة الجبل للأحجار',
        date: new Date(Date.now() - 604800000).toISOString().split('T')[0], // 7 days ago
        items: [],
        expenses: [],
        totalGoodsValue: 15000,
        totalExpensesValue: 0,
        totalAmount: 15000,
        paidAmount: 0,
        remainingAmount: 15000,
        paymentType: 'Credit'
    },
    ...GENERATED_PURCHASE_DRAFTS,
    ...GENERATED_PURCHASE_CONFIRMED
];

export const INITIAL_EMPLOYEES: Employee[] = [
    {
        id: 'emp-1',
        name: 'محمد علي',
        type: 'employee',
        role: 'مدير المصنع',
        salary: 3500,
        payPeriod: 'monthly',
        lastPayDate: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString().split('T')[0],
        balance: 0,
        history: []
    },
    {
        id: 'emp-2',
        name: 'أحمد سالم',
        type: 'craftsman',
        role: 'حرفي قص',
        balance: 250,
        history: [{ date: new Date().toISOString().split('T')[0], type: 'opening_balance', description: 'رصيد افتتاحي', amount: 250 }]
    }
];

// --- MOCK WORK ORDERS GENERATOR ---
const createMockWorkOrder = (idSuffix: number, status: WorkOrderStatus): WorkOrder => {
  const customer = random(INITIAL_CUSTOMERS);
  const isCompleted = status === 'completed';
  const daysAgo = isCompleted ? randomInt(5, 30) : randomInt(0, 10);

  // Mock Items
  const itemCount = randomInt(1, 3);
  const items = Array.from({ length: itemCount }).map((_, i) => ({
    itemName: random(INITIAL_INVENTORY.filter(x => x.category === 'Stones')).name,
    measurements: [
      { id: Date.now() + i, length: randomInt(100, 200), width: randomInt(30, 60), count: randomInt(1, 5), sqM: 0 } // simplified sqM
    ]
  }));

  // Mock Summary
  const marbleCut = randomInt(0, 50);
  const graniteCut = randomInt(0, 50);

  return {
    id: `WO-${idSuffix}`,
    invoiceId: `INV-${idSuffix}`,
    customerName: customer.name,
    date: getDateAgo(daysAgo),
    status: status,
    items: items,
    summary: {
      marbleCuttingMeters: marbleCut,
      graniteCuttingMeters: graniteCut,
      marbleServices: marbleCut > 0 ? [{ serviceName: 'قص مستقيم', quantity: marbleCut, unit: 'م.ط' }] : [],
      graniteServices: graniteCut > 0 ? [{ serviceName: 'تلميع', quantity: graniteCut, unit: 'م.ط' }] : []
    },
    craftsmanId: isCompleted ? 'emp-2' : undefined,
    craftsmanShareApplied: isCompleted ? randomInt(50, 200) : undefined
  };
};

export const INITIAL_WORK_ORDERS: WorkOrder[] = [
  ...Array.from({ length: 15 }).map((_, i) => createMockWorkOrder(100 + i, 'pending')),
  ...Array.from({ length: 15 }).map((_, i) => createMockWorkOrder(200 + i, 'in_progress')),
  ...Array.from({ length: 15 }).map((_, i) => createMockWorkOrder(300 + i, 'completed')),
];
