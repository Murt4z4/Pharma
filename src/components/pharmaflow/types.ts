export type NavPage = 'dashboard' | 'orders' | 'inventory' | 'automation' | 'new-order';

export interface Order {
  id: string;
  product: string;
  supplier: string;
  quantity: number;
  status: 'Completed' | 'Pending' | 'Processing';
  sapSync: boolean;
  date: string;
}

export interface InventoryItem {
  id: string;
  product: string;
  stock: number;
  capacity: number;
  reorderThreshold: number;
  unit: string;
}

export interface AutomationRule {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  lastRun: string;
  category: string;
}
