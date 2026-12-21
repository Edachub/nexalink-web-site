/**
 * Marketing copy and structured content for the site and the brochure.
 * Edit freely - components and the brochure render whatever is here.
 * Every figure below is counted from the product itself; keep it that way.
 */

export type IconName =
  | "sales"
  | "design"
  | "manufacturing"
  | "purchase"
  | "inventory"
  | "accounts"
  | "hr"
  | "quality"
  | "admin"
  | "dashboard"
  | "trace"
  | "document"
  | "mail"
  | "shield"
  | "database"
  | "refresh"
  | "layers"
  | "bolt"
  | "phone"
  | "desktop"
  | "workspace";

/** Which animated scene a module or showcase step shows (see components/scenes). */
export type SceneName =
  | "orders"
  | "engineering"
  | "shopfloor"
  | "purchase"
  | "stores"
  | "quality"
  | "accounts"
  | "hr"
  | "control"
  | "workspace"
  | "dashboard"
  | "documents"
  | "trace";

export const stats: { value: number; suffix: string; label: string }[] = [
  { value: 15, suffix: "+", label: "modules in one system" },
  { value: 120, suffix: "+", label: "working screens" },
  { value: 20, suffix: "+", label: "print-ready documents" },
  { value: 2, suffix: "", label: "apps - Windows and Android" },
];

export const modules: {
  key: string;
  icon: IconName;
  scene: SceneName;
  name: string;
  tagline: string;
  points: string[];
}[] = [
  {
    key: "business",
    icon: "sales",
    scene: "orders",
    name: "Business & Sales",
    tagline: "Own the customer from first enquiry to the last delivery.",
    points: [
      "Enquiries, quotations and budgetary quotes with MOQ",
      "Proforma invoices; domestic, export, labour and development orders",
      "One-window billing plan with week-by-week targets",
      "Order status, production status reports and part history",
    ],
  },
  {
    key: "design",
    icon: "design",
    scene: "engineering",
    name: "Design & Engineering",
    tagline: "Turn an order into build-ready engineering data.",
    points: [
      "Work orders, internal work orders and projects",
      "Multi-level bills of material, supplier-wise BOM prints",
      "Material requisitions and reservations against stock",
      "Built-in 3D, DXF and PCB viewers",
    ],
  },
  {
    key: "manufacturing",
    icon: "manufacturing",
    scene: "shopfloor",
    name: "Manufacturing",
    tagline: "Plan, release and follow every job on the floor.",
    points: [
      "Job cards with their own BOM, activity and hourly updates",
      "Machine utilization, load planning and delivery planning",
      "Planned overtime, tool breakage and delivery challans",
      "Costing, amendment requests and production reports",
    ],
  },
  {
    key: "purchase",
    icon: "purchase",
    scene: "purchase",
    name: "Purchase",
    tagline: "Buy exactly what the floor needs - and approve it properly.",
    points: [
      "Purchase requests raised straight from the BOM",
      "Local, import and labour purchase orders",
      "Checkers and approvers, with a locked preview until final approval",
      "Approver reports, amendment requests and purchase history",
    ],
  },
  {
    key: "inventory",
    icon: "inventory",
    scene: "stores",
    name: "Inventory & Stores",
    tagline: "Know what is on hand, where it sits and what it cost.",
    points: [
      "Goods receipt with freight and other charges, unit conversion",
      "Stock valued from actual purchases, by location",
      "Material requisitions, reservations and issue",
      "Every transaction linked back to its source document",
    ],
  },
  {
    key: "quality",
    icon: "quality",
    scene: "quality",
    name: "Quality",
    tagline: "Nothing moves until it passes.",
    points: [
      "Inward inspection that releases stock lot by lot",
      "Final inspection for semi-finished and finished parts",
      "Certificate of Conformance",
      "Rejections, rework and scrap, traced to the part",
    ],
  },
  {
    key: "accounts",
    icon: "accounts",
    scene: "accounts",
    name: "Accounts",
    tagline: "Close the loop from dispatch to cash.",
    points: [
      "Invoicing with shipping clearance and date lock",
      "Credit and debit notes, payments and advances",
      "Ledgers, statements, TDS and ledger sync",
      "Automatic payment reminders by e-mail",
    ],
  },
  {
    key: "hr",
    icon: "hr",
    scene: "hr",
    name: "HR & Payroll",
    tagline: "People, attendance and pay - in the same system as the work.",
    points: [
      "Attendance with loss of pay, half days and shifts",
      "Leave requests with two-stage approval and leave balances",
      "Overtime planned by production, allowed by HR",
      "Salary, advances, payslips and canteen",
    ],
  },
  {
    key: "control",
    icon: "admin",
    scene: "control",
    name: "Reports & Control",
    tagline: "See everything. Let each person see only their part.",
    points: [
      "Reports for every department, in Excel and PDF",
      "Permissions per screen: view, edit and delete",
      "Authenticator-app sign-in and active session control",
      "Alerts sent to the right role when work is handed over",
    ],
  },
  {
    key: "workspace",
    icon: "workspace",
    scene: "workspace",
    name: "Workspace",
    tagline: "The everyday tools, next to the work they are about.",
    points: [
      "To-Do lists and reminders",
      "Minutes of meeting with print-ready copies",
      "Daily updates from every team",
      "My HR: own leave, payslips and attendance",
    ],
  },
];

/** The connected flow - one order, every department. */
export const flow: { step: string; module: string; doc: string; detail: string }[] = [
  { step: "Enquiry", module: "Business", doc: "ENQ-0318", detail: "The customer's requirement, captured once." },
  { step: "Quotation", module: "Business", doc: "QT-0142", detail: "Costed and sent as a branded PDF." },
  { step: "Sales order", module: "Business", doc: "SO-0097", detail: "Confirmed with delivery dates." },
  { step: "Work order & BOM", module: "Engineering", doc: "WO-0211", detail: "Bill of material released for build." },
  { step: "Purchase request", module: "Purchase", doc: "PR-0530", detail: "Raised straight from the BOM." },
  { step: "PO approval", module: "Purchase", doc: "PO-0884", detail: "Checked, approved, then printable." },
  { step: "Goods receipt", module: "Stores", doc: "GR-1206", detail: "Received with charges, held for inspection." },
  { step: "Job card & production", module: "Manufacturing", doc: "JC-2045", detail: "Released with its own BOM; output and machine time logged hourly." },
  { step: "Final inspection", module: "Quality", doc: "CoC-0412", detail: "Passed with a certificate of conformance." },
  { step: "Dispatch", module: "Stores", doc: "DC-0675", detail: "Delivery challan and shipping clearance." },
  { step: "Invoice", module: "Accounts", doc: "INV-2412", detail: "Billed against the dispatch, with GST." },
  { step: "Payment & ledger", module: "Accounts", doc: "RCP-0907", detail: "Collected, posted and passed to Tally." },
];

/** Recent releases. Newest first. */
export const updates: { date: string; area: string; title: string; body: string }[] = [
  {
    date: "Dec 2026",
    area: "HR",
    title: "Loss of pay and direct overtime",
    body: "Apply leave as loss of pay, see only the leave types your balance allows, and let HR add overtime hours directly.",
  },
  {
    date: "Dec 2026",
    area: "Mobile",
    title: "Android app, brought up to date",
    body: "Overtime, attendance and leave on the phone, along with orders, purchase approvals and the shop floor.",
  },
  {
    date: "Dec 2026",
    area: "Business",
    title: "Production status reports",
    body: "One click turns a work order or customer order into a detailed PDF with charts of where every part stands.",
  },
  {
    date: "Dec 2026",
    area: "Business",
    title: "One-window billing plan",
    body: "Plan what will be billed week by week, in a single list, with excess-order reports beside it.",
  },
  {
    date: "Dec 2026",
    area: "Stores",
    title: "Charges and approvals on goods receipt",
    body: "Freight and other charges on receipts, approvals before payables, and links from every payable to its receipt.",
  },
  {
    date: "Dec 2026",
    area: "Accounts",
    title: "Credit and debit notes",
    body: "Raise, print and track notes against invoices and receipts, with ledgers kept in step.",
  },
  {
    date: "Dec 2026",
    area: "Purchase",
    title: "PO checkers and approver reports",
    body: "A checker step before approval, a preview that stays locked until it is approved, and a report per approver.",
  },
  {
    date: "Dec 2026",
    area: "Business",
    title: "All documents in one ZIP",
    body: "Every print for an order - quotation to invoice - in print format, sorted into folders, in one download.",
  },
  {
    date: "Dec 2026",
    area: "Manufacturing",
    title: "Delivery planning and tool breakage",
    body: "Plan deliveries against capacity, and record tool breakage on its own job card with a report.",
  },
  {
    date: "Dec 2026",
    area: "Business",
    title: "Budgetary quotes with MOQ",
    body: "Quote early with minimum order quantities, and keep quote lines in a clean table.",
  },
];

/** Sticky "in action" showcase. */
export const showcase: { scene: SceneName; label: string; title: string; body: string; bullets: string[] }[] = [
  {
    scene: "dashboard",
    label: "Live dashboards",
    title: "Every department opens to its own numbers.",
    body: "Open orders, floor load, purchase spend, receivables, attendance - each team sees what it acts on, the moment it changes.",
    bullets: ["A dashboard per department", "Figures straight from live data", "No spreadsheet reconciliation"],
  },
  {
    scene: "shopfloor",
    label: "Shop floor",
    title: "The factory floor, as it happens.",
    body: "Job cards, hourly output, machine utilization and load planning show where capacity is tight before it becomes a late delivery.",
    bullets: ["Hourly output per machine", "Load and delivery planning", "Overtime planned, then allowed by HR"],
  },
  {
    scene: "purchase",
    label: "Approvals",
    title: "Approvals that move on their own.",
    body: "Requests go to the right checker and approver, alerts pop up for the next person, and nothing prints until it is approved.",
    bullets: ["Checker and approver steps", "Alerts by role when work is handed over", "Approve from the phone"],
  },
  {
    scene: "documents",
    label: "Paperwork",
    title: "The paperwork writes itself.",
    body: "Quotations, purchase orders, job cards, challans, invoices, certificates and payslips come out as clean, branded documents - with sign and seal.",
    bullets: ["20+ print-ready documents", "Every print for an order in one ZIP", "Company branding, sign and seal"],
  },
  {
    scene: "trace",
    label: "Traceability",
    title: "Trace anything back to where it started.",
    body: "Every part carries its history: the enquiry, the BOM, the purchase, the job cards, the inspection and the invoice that shipped it.",
    bullets: ["Order and part trace", "Stock linked to source documents", "Quality history per part"],
  },
  {
    scene: "hr",
    label: "People & pay",
    title: "Attendance, leave and pay that agree with the floor.",
    body: "Attendance with loss of pay and half days, leave by balance, and overtime that only counts once HR allows it.",
    bullets: ["Loss of pay and half days", "Two-stage leave approval", "Payslips from the same data"],
  },
];

export const platform: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "desktop",
    title: "Windows desktop app",
    body: "A fast, keyboard-friendly app for full working days, with updates delivered inside the app.",
  },
  {
    icon: "phone",
    title: "Android app",
    body: "Approvals, orders, attendance and the shop floor in your pocket - on the same live data.",
  },
  {
    icon: "database",
    title: "One database",
    body: "Every department works on the same PostgreSQL records. Enter data once; everyone downstream sees it.",
  },
  {
    icon: "shield",
    title: "Secure by design",
    body: "Permissions per screen, authenticator-app sign-in, login lockouts and control over active sessions.",
  },
  {
    icon: "mail",
    title: "Works while you don't",
    body: "Payment reminders and hand-over alerts are sent by the server, whether or not anyone has the app open.",
  },
  {
    icon: "layers",
    title: "Built for manufacturing",
    body: "BOMs, job cards, machine time, inspection and costing are the core - not add-ons to an accounting package.",
  },
];

export const marquee = [
  "Enquiry",
  "Quotation",
  "Sales order",
  "Bill of material",
  "Purchase order",
  "Goods receipt",
  "Inspection",
  "Job card",
  "Machine utilization",
  "Delivery challan",
  "Invoice",
  "Ledger",
  "Attendance",
  "Payslip",
];
