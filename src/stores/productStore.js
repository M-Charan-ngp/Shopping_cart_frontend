import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useProductStore = defineStore('products', () => {
  const items = ref([
    { id: 1, name: 'Monitor', price: 15000, category: 'Electronics', stock: 10 },
    { id: 2, name: 'Milk', price: 25, category: 'Dairy', stock: 20 },
    { id: 3, name: 'Bread', price: 40, category: 'Bakery', stock: 15 },
    { id: 4, name: 'Keyboard', price: 500, category: 'Electronics', stock: 10 },
    { id: 5, name: 'Curd', price: 15, category: 'Dairy', stock: 20 },
    { id: 6, name: 'Cake', price: 230, category: 'Bakery', stock: 15 },
    { id: 7, name: 'Mouse', price: 150, category: 'Electronics', stock: 10 },
    { id: 8, name: 'Ghee', price: 600, category: 'Dairy', stock: 20 },
    { id: 9, name: 'Puff', price: 25, category: 'Bakery', stock: 15 },
    { id: 10, name: 'Headphones', price: 1500, category: 'Electronics', stock: 10 },
    { id: 11, name: 'Cheese', price: 45, category: 'Dairy', stock: 20 },
    { id: 12, name: 'Jam Bun', price: 25, category: 'Bakery', stock: 15 }
  ]);

  const addProduct = (product) => {
    items.value.push({ ...product, id: Date.now() });
  };

  const categories = computed(() => {
    const allCategories = items.value.map(item => item.category);
    return [...new Set(allCategories)];
  });

  const editProduct = (updatedProduct) => {
    const index = items.value.findIndex(p => p.id === updatedProduct.id);
    if (index !== -1) items.value[index] = updatedProduct;
  };

  const deleteProduct = (id) => {
    items.value = items.value.filter(p => p.id !== id);
  };
const adjustStock = (id, amount) => {
    const item = items.value.find(p => p.id === id);
    if (item) {
        const positiveAmount = Math.abs(amount); 
        item.stock = Math.max(0, item.stock + positiveAmount);
    }
};
  const reduceStock = (id, quantity) => {
    const item = items.value.find(p => p.id === id);
    if (item && item.stock >= quantity) {
      item.stock -= quantity;
    }
  };

return { 
    items, 
    categories,
    addProduct, 
    editProduct,
    adjustStock, 
    deleteProduct, 
    reduceStock 
};
});