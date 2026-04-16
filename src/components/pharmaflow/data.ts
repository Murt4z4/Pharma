import { Order, InventoryItem, AutomationRule } from './types';

export const MOCK_ORDERS: Order[] = [
  { id: 'ORD-2024-PH-00847', product: 'Amoxicillin 500mg', supplier: 'PharmaCorp Global', quantity: 5000, status: 'Processing', sapSync: true, date: '2024-01-15' },
  { id: 'ORD-2024-PH-00846', product: 'Insulin Glargine', supplier: 'BioSynth Labs', quantity: 1200, status: 'Completed', sapSync: true, date: '2024-01-14' },
  { id: 'ORD-2024-PH-00845', product: 'Metformin HCL 850mg', supplier: 'MediSource Ltd', quantity: 8000, status: 'Completed', sapSync: true, date: '2024-01-14' },
  { id: 'ORD-2024-PH-00844', product: 'Paracetamol 500mg', supplier: 'GenPharma Inc', quantity: 15000, status: 'Pending', sapSync: false, date: '2024-01-13' },
  { id: 'ORD-2024-PH-00843', product: 'Lisinopril 10mg', supplier: 'CardioMed Supply', quantity: 3000, status: 'Completed', sapSync: true, date: '2024-01-12' },
  { id: 'ORD-2024-PH-00842', product: 'Atorvastatin 20mg', supplier: 'PharmaCorp Global', quantity: 4500, status: 'Completed', sapSync: true, date: '2024-01-11' },
  { id: 'ORD-2024-PH-00841', product: 'Omeprazole 20mg', supplier: 'MediSource Ltd', quantity: 6000, status: 'Pending', sapSync: false, date: '2024-01-10' },
  { id: 'ORD-2024-PH-00840', product: 'Azithromycin 250mg', supplier: 'BioSynth Labs', quantity: 2000, status: 'Completed', sapSync: true, date: '2024-01-09' },
];

export const MOCK_INVENTORY: InventoryItem[] = [
  { id: 'INV-001', product: 'Amoxicillin 500mg', stock: 12500, capacity: 20000, reorderThreshold: 5000, unit: 'units' },
  { id: 'INV-002', product: 'Insulin Glargine', stock: 800, capacity: 3000, reorderThreshold: 500, unit: 'vials' },
  { id: 'INV-003', product: 'Metformin HCL 850mg', stock: 18000, capacity: 25000, reorderThreshold: 6000, unit: 'units' },
  { id: 'INV-004', product: 'Paracetamol 500mg', stock: 2100, capacity: 30000, reorderThreshold: 5000, unit: 'units' },
  { id: 'INV-005', product: 'Lisinopril 10mg', stock: 9200, capacity: 15000, reorderThreshold: 3000, unit: 'units' },
  { id: 'INV-006', product: 'Atorvastatin 20mg', stock: 6800, capacity: 12000, reorderThreshold: 2500, unit: 'units' },
  { id: 'INV-007', product: 'Omeprazole 20mg', stock: 4100, capacity: 10000, reorderThreshold: 2000, unit: 'units' },
  { id: 'INV-008', product: 'Azithromycin 250mg', stock: 1100, capacity: 5000, reorderThreshold: 1000, unit: 'units' },
];

export const MOCK_AUTOMATION_RULES: AutomationRule[] = [
  { id: 'AUT-001', name: 'Auto-Reorder Low Stock', description: 'Triggers SAP purchase order when inventory falls below reorder threshold', enabled: true, lastRun: '2024-01-15 14:32', category: 'Inventory' },
  { id: 'AUT-002', name: 'SAP Order Sync', description: 'Synchronizes all pending orders with SAP ERP in real-time', enabled: true, lastRun: '2024-01-15 14:00', category: 'Sync' },
  { id: 'AUT-003', name: 'Supplier Invoice Validation', description: 'Validates supplier invoices against PO data and flags discrepancies', enabled: true, lastRun: '2024-01-15 09:15', category: 'Finance' },
  { id: 'AUT-004', name: 'Expiry Date Monitor', description: 'Scans inventory for products within 90 days of expiration and alerts procurement', enabled: false, lastRun: '2024-01-14 06:00', category: 'Compliance' },
  { id: 'AUT-005', name: 'Compliance Report Generator', description: 'Generates weekly GMP compliance reports and distributes to stakeholders', enabled: true, lastRun: '2024-01-14 23:59', category: 'Compliance' },
  { id: 'AUT-006', name: 'Demand Forecasting Model', description: 'AI-driven demand prediction updates procurement plan every 24 hours', enabled: false, lastRun: '2024-01-13 12:00', category: 'AI' },
];

export const ACTIVITY_FEED = [
  { id: 1, action: 'Order ORD-2024-PH-00847 submitted', time: '2 minutes ago', type: 'order', icon: '📦' },
  { id: 2, action: 'SAP sync completed — 12 orders updated', time: '18 minutes ago', type: 'sync', icon: '🔄' },
  { id: 3, action: 'Low stock alert: Paracetamol 500mg', time: '1 hour ago', type: 'alert', icon: '⚠️' },
  { id: 4, action: 'Automation rule triggered: Auto-Reorder', time: '2 hours ago', type: 'automation', icon: '⚙️' },
  { id: 5, action: 'Supplier invoice validated: BioSynth Labs', time: '3 hours ago', type: 'finance', icon: '✅' },
];
