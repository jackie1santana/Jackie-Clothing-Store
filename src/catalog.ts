export type Category = 'Outerwear' | 'Essentials' | 'Accessories';
export type Kind = 'coat' | 'jacket' | 'tee' | 'sweater' | 'bag' | 'cap';
export type Product = {
  id: number; title: string; category: Category; description: string;
  price: number; kind: Kind; color: string; backdrop: string;
};
export type CartItem = Product & { amount: number };

export const products: Product[] = [
  {id: 1, title: 'The City Trench', category: 'Outerwear', description: 'A belted, full-length silhouette for the in-between season.', price: 12800, kind: 'coat', color: '#866850', backdrop: '#e9d9c4'},
  {id: 2, title: 'Station Jacket', category: 'Outerwear', description: 'A cropped layer with generous pockets and a relaxed fit.', price: 8600, kind: 'jacket', color: '#434f43', backdrop: '#dce0d1'},
  {id: 3, title: 'Everyday Crew', category: 'Essentials', description: 'A heavyweight crewneck tee with an easy, straight cut.', price: 3200, kind: 'tee', color: '#d0a58e', backdrop: '#efe1da'},
  {id: 4, title: 'Sunday Knit', category: 'Essentials', description: 'A soft ribbed sweater in a rich, deep ink blue.', price: 6800, kind: 'sweater', color: '#435376', backdrop: '#dce2eb'},
  {id: 5, title: 'Market Tote', category: 'Accessories', description: 'A structured carryall for coffee runs and everything after.', price: 4200, kind: 'bag', color: '#a07147', backdrop: '#e9d9c5'},
  {id: 6, title: 'Weekend Cap', category: 'Accessories', description: 'A low-profile cotton cap with a curved brim.', price: 2800, kind: 'cap', color: '#774a55', backdrop: '#eadce1'},
];

export const categories: Category[] = ['Outerwear', 'Essentials', 'Accessories'];
const usd = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'});
export const money = (cents: number) => usd.format(cents / 100);
