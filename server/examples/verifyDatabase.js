/**
 * Quick verification of product database
 */
import { allProducts } from '../data/productDatabase.js';

console.log('\n📊 DATABASE VERIFICATION');
console.log('═'.repeat(50));

// Count products by category
const categories = {};
allProducts.forEach(p => {
  categories[p.category] = (categories[p.category] || 0) + 1;
});

console.log(`\n✅ Total Products: ${allProducts.length}`);
console.log(`\n📁 Products by Category:`);
for (const [cat, count] of Object.entries(categories)) {
  console.log(`   ${cat}: ${count} products`);
}

// Show sample products
console.log(`\n🎲 Sample Products:`);
const samples = [0, 25, 50, 75, 95];
samples.forEach(idx => {
  if (allProducts[idx]) {
    const p = allProducts[idx];
    const prices = p.prices.map(pr => `${pr.platform}: $${pr.price.toFixed(2)}`).join(', ');
    console.log(`   ${p.id}. ${p.name} - ${prices}`);
  }
});

console.log('\n' + '═'.repeat(50));
console.log('✅ Database loaded successfully!\n');
