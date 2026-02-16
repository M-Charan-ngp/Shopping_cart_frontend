import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useProductStore = defineStore('products', () => {
  const items = ref([
    { id: 1, name: 'Monitor', price: 15000, category: 'Electronics', stock: 10 },
    { id: 2, name: 'Milk', price: 2.99, category: 'Dairy', stock: 20 },
    { id: 3, name: 'Bread', price: 2.5, category: 'Bakery', stock: 15 }
  ]);

  const addProduct = (product) => {
    items.value.push({ ...product, id: Date.now() });
  };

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
            item.stock = Math.max(0, item.stock + amount);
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
    addProduct, 
    editProduct,
    adjustStock, 
    deleteProduct, 
    reduceStock 
};
});