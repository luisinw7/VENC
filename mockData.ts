export type Category = 'Geladeira' | 'Despensa' | 'Freezer' | 'Farmácia' | 'Limpeza' | 'Beleza';
export type Status = 'ok' | 'warning' | 'critical' | 'expired';

export interface Item {
  id: string;
  name: string;
  category: Category;
  expiryDate: Date;
  quantity: number;
  unit: string;
  emoji: string;
  barcode?: string;
  addedAt: Date;
  location?: string;
}

export function getStatus(expiryDate: Date): Status {
  const today = new Date();
  const diffDays = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return 'expired';
  if (diffDays <= 3) return 'critical';
  if (diffDays <= 7) return 'warning';
  return 'ok';
}

export function getDaysLeft(expiryDate: Date): number {
  const today = new Date();
  return Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

const today = new Date();
const addDays = (days: number) => {
  const d = new Date(today);
  d.setDate(d.getDate() + days);
  return d;
};

export const mockItems: Item[] = [
  { id: '1', name: 'Leite Integral', category: 'Geladeira', expiryDate: addDays(-1), quantity: 1, unit: 'L', emoji: '🥛', addedAt: addDays(-10) },
  { id: '2', name: 'Iogurte Grego', category: 'Geladeira', expiryDate: addDays(1), quantity: 2, unit: 'un', emoji: '🫙', addedAt: addDays(-5) },
  { id: '3', name: 'Presunto Fatiado', category: 'Geladeira', expiryDate: addDays(2), quantity: 1, unit: 'pct', emoji: '🥩', addedAt: addDays(-3) },
  { id: '4', name: 'Queijo Mussarela', category: 'Geladeira', expiryDate: addDays(4), quantity: 1, unit: 'pct', emoji: '🧀', addedAt: addDays(-7) },
  { id: '5', name: 'Maçã Fuji', category: 'Geladeira', expiryDate: addDays(5), quantity: 6, unit: 'un', emoji: '🍎', addedAt: addDays(-2) },
  { id: '6', name: 'Frango Congelado', category: 'Freezer', expiryDate: addDays(45), quantity: 2, unit: 'kg', emoji: '🍗', addedAt: addDays(-15) },
  { id: '7', name: 'Arroz Branco', category: 'Despensa', expiryDate: addDays(180), quantity: 5, unit: 'kg', emoji: '🍚', addedAt: addDays(-30) },
  { id: '8', name: 'Dipirona 500mg', category: 'Farmácia', expiryDate: addDays(3), quantity: 20, unit: 'cp', emoji: '💊', addedAt: addDays(-60) },
  { id: '9', name: 'Protetor Solar FPS50', category: 'Beleza', expiryDate: addDays(6), quantity: 1, unit: 'un', emoji: '🧴', addedAt: addDays(-180) },
  { id: '10', name: 'Detergente Líquido', category: 'Limpeza', expiryDate: addDays(365), quantity: 2, unit: 'un', emoji: '🧹', addedAt: addDays(-20) },
  { id: '11', name: 'Manteiga', category: 'Geladeira', expiryDate: addDays(12), quantity: 1, unit: 'un', emoji: '🧈', addedAt: addDays(-8) },
  { id: '12', name: 'Suco de Laranja', category: 'Geladeira', expiryDate: addDays(7), quantity: 1, unit: 'L', emoji: '🍊', addedAt: addDays(-1) },
  { id: '13', name: 'Whey Protein', category: 'Despensa', expiryDate: addDays(8), quantity: 1, unit: 'kg', emoji: '💪', addedAt: addDays(-90) },
  { id: '14', name: 'Pão de Forma', category: 'Despensa', expiryDate: addDays(2), quantity: 1, unit: 'pct', emoji: '🍞', addedAt: addDays(-3) },
  { id: '15', name: 'Ovo Caipira', category: 'Geladeira', expiryDate: addDays(20), quantity: 12, unit: 'un', emoji: '🥚', addedAt: addDays(-5) },
];

export const statsData = {
  itemsSaved: 1247,
  moneySaved: 847.50,
  wasteReduced: 23.4,
  alertsSent: 3891,
};

export const categoryColors: Record<Category, { bg: string; text: string; border: string }> = {
  'Geladeira': { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30' },
  'Despensa': { bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'border-amber-500/30' },
  'Freezer': { bg: 'bg-cyan-500/20', text: 'text-cyan-400', border: 'border-cyan-500/30' },
  'Farmácia': { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30' },
  'Limpeza': { bg: 'bg-purple-500/20', text: 'text-purple-400', border: 'border-purple-500/30' },
  'Beleza': { bg: 'bg-pink-500/20', text: 'text-pink-400', border: 'border-pink-500/30' },
};
