// Demo data for the seller dashboard and graphs page (amounts in ₹)
export const money = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

function series(labels, base, amp, seed) {
  return labels.map((label, i) => {
    const value = Math.round(base + Math.sin(i * 0.9 + seed) * amp + Math.cos(i * 0.4 + seed * 2) * amp * 0.5);
    return { label, value, sales: Math.round(value / 55) };
  });
}

const monthsShort = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const salesRanges = {
  "7D": [
    { label: "Aug 24", value: 24000, sales: 430 },
    { label: "Aug 25", value: 33000, sales: 590 },
    { label: "Aug 26", value: 29000, sales: 510 },
    { label: "Aug 27", value: 47650, sales: 862 },
    { label: "Aug 28", value: 38000, sales: 690 },
    { label: "Aug 29", value: 31000, sales: 560 },
  ],
  "1M": series(["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5"], 36000, 9000, 1),
  "6M": series(monthsShort.slice(2, 8), 40000, 11000, 2),
  "1Y": series(monthsShort, 38000, 12000, 3),
};
export const salesRangeText = {
  "7D": "Aug 24 - Aug 29, 2026",
  "1M": "Last 30 days",
  "6M": "Mar - Aug, 2026",
  "1Y": "Sep 2025 - Aug 2026",
};

export const earnings = {
  balance: 12560,
  parts: [
    { label: "Income", value: 20656, ring: 45, color: "#f5b400" },
    { label: "Taxes", value: 2650, ring: 30, color: "#f26b0f" },
    { label: "Fees", value: 962, ring: 25, color: "#7cb518" },
  ],
};

export const orders = [
  { id: "#A580", date: "Aug 15, 2026", product: "Classic Runner Sneakers", payment: "Paid", status: "Delivered", total: 2499 },
  { id: "#B260", date: "Aug 15, 2026", product: "Wireless Headphones", payment: "Paid", status: "Delivered", total: 2999 },
  { id: "#A583", date: "Aug 15, 2026", product: "Everyday Tote Bag", payment: "Unpaid", status: "In Progress", total: 999 },
  { id: "#A584", date: "Aug 15, 2026", product: "Minimal Wrist Watch", payment: "Paid", status: "Delivered", total: 1899 },
  { id: "#A076", date: "Aug 15, 2026", product: "Everyday Tote Bag", payment: "Unpaid", status: "Cancel", total: 999 },
  { id: "#A581", date: "Aug 15, 2026", product: "Ceramic Coffee Mug", payment: "Paid", status: "Delivered", total: 499 },
  { id: "#A590", date: "Aug 14, 2026", product: "Simple Gold Necklace", payment: "Paid", status: "In Progress", total: 1199 },
  { id: "#A591", date: "Aug 14, 2026", product: "Classic Sunglasses", payment: "Paid", status: "Delivered", total: 799 },
];

export const stats = [
  { label: "Orders", value: "254", change: "12.5%", up: true, tone: "yellow", icon: "🛒" },
  { label: "Revenue", value: "₹6,260", change: "7.1%", up: true, tone: "peach", icon: "💰" },
  { label: "Earnings", value: "₹2,567", change: "0.32%", up: false, tone: "green", icon: "💵" },
];

export const countries = [
  { name: "India", pct: 80, color: "#f5b400" },
  { name: "United Kingdom", pct: 65, color: "#f26b0f" },
  { name: "Germany", pct: 52, color: "#7cb518" },
  { name: "Russia", pct: 35, color: "#9cc9c9" },
];

// ---- Graphs page ----
export const monthlyRevenue = monthsShort.map((label, i) => ({
  label,
  value: Math.round(42000 + i * 3800 + Math.sin(i * 1.3) * 9000),
  sales: 0,
}));

export const ordersByCategory = [
  { label: "Tech & Gadgets", value: 120, color: "#f5b400" },
  { label: "Style & Fashion", value: 96, color: "#f26b0f" },
  { label: "Jewellery", value: 54, color: "#7cb518" },
  { label: "Everyday Finds", value: 78, color: "#9cc9c9" },
];

export const topProducts = [
  { label: "Wireless Headphones", value: 182 },
  { label: "Classic Runner Sneakers", value: 156 },
  { label: "Everyday Backpack", value: 131 },
  { label: "Minimal Wrist Watch", value: 108 },
  { label: "Ceramic Coffee Mug", value: 94 },
];

export const weeklyOrders = [
  { label: "Mon", value: 32 },
  { label: "Tue", value: 41 },
  { label: "Wed", value: 38 },
  { label: "Thu", value: 52 },
  { label: "Fri", value: 61 },
  { label: "Sat", value: 74 },
  { label: "Sun", value: 49 },
];

export const sellerMenu = [
  { id: "dashboard", label: "Dashboard", icon: "▦" },
  { id: "orders", label: "Orders", icon: "🛒" },
  { id: "graphs", label: "Analytics", icon: "📈" },
];
