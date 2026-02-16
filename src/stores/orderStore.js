import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useOrderStore = defineStore('orders', () => {
  const allOrders = ref([]);

  const totalEarnings = computed(() => 
    allOrders.value.reduce((sum, order) => sum + order.total, 0)
  );

  const placeOrder = (order) => {
    allOrders.value.push({ ...order, id: `ORD-${Date.now()}`, date: new Date() });
  };
  const getOrdersByCustomerId = computed(() => {
    return (customerId) => allOrders.value.filter(order => order.customerId === customerId);
  });

  return {
        allOrders, 
        totalEarnings,
        getOrdersByCustomerId,
        placeOrder 
    };
});