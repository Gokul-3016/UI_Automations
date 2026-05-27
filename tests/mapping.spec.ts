interface Product {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
}

const apiResponse: Product[] = [
  { id: 1, name: 'Mouse', price: 25, inStock: true },
  { id: 2, name: 'Monitor', price: 200, inStock: false },
  { id: 3, name: 'Keyboard', price: 50, inStock: true },
  { id: 4, name: 'HDMI Cable', price: 10, inStock: true },
  { id: 5, name: 'Webcam', price: 80, inStock: true },
];

function getCheapestAvailable(products: Product[]): string[] {
  return products
    .filter(p => p.inStock)                         // 1. Only available items
    .sort((a, b) => a.price - b.price)              // 2. Sort Ascending
    .slice(0, 3)                                    // 3. Take top 3
    .map(p => p.name);                              // 4. Return just the names
}

console.log(getCheapestAvailable(apiResponse)); 
// Output: ["HDMI Cable", "Mouse", "Keyboard"]