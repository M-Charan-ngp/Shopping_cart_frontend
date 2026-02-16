import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useCustomerStore = defineStore('customer', () => {
  const Users = [
    { id: '1', name: 'Charan', email: 'charan@gmail.com', password:"" },
    { id: '2', name: 'Sanjay', email: 'sanjay@gmail.com', password:"" }
  ];

  const user = ref(Users[0]); 
  const cart = ref([]);
  const cartTotal = computed(() => 
    cart.value.reduce((total, item) => total + (item.price * item.quantity), 0)
  );
  const addUser = (user) => {
    Users.value.push({...user, id: Date.now()})
  }
  const addToCart = (product) => {
    if (product.stock <= 0) return false;
        const existing = cart.value.find(item => item.id === product.id);
        if (existing) {
            if (existing.quantity < product.stock) {
                existing.quantity++;
            }
        } else {
            cart.value.push({ ...product, quantity: 1 });
        }
    };

  const removeFromCart = (productId) => {
    cart.value = cart.value.filter(item => item.id !== productId);
  };

  const clearCart = () => {
    cart.value = [];
  };

  const getUserById = (id) => {
  const foundUser = Users.find(u => u.id === id);
  if (foundUser) {
    user.value = foundUser;
  }
};

  return { 
    user,
    addUser,
    cart, 
    cartTotal,
    addToCart, 
    removeFromCart, 
    clearCart,
    getUserById,
    Users
  };
});