
<script setup>
import { ref } from 'vue';
import { useOrderStore } from '@/stores/orderStore';
import ProductList from '@/components/ProductList.vue';
import OrderList from '@/components/OrderList.vue';
import { useRouter } from 'vue-router';

const router = useRouter()
const tab = ref('products');
const orderStore = useOrderStore();
const logout = () => {
  router.push('/');
};
</script>

<template>
  <v-container fluid class="mt-16">
    <v-app-bar color="primary" flat>
      <v-app-bar-title> WELCOME ADMIN</v-app-bar-title>
      <v-btn @click="logout">
        <v-icon>mdi-logout</v-icon>
      </v-btn>
    </v-app-bar>

    <v-row>
      <v-col cols="12">
        <v-tabs v-model="tab" color="primary" align-tabs="center" grow border-bottom>
          <v-tab value="products">
            Manage Products
          </v-tab>
          <v-tab value="orders">
            All Orders
          </v-tab>
        </v-tabs>

        <v-window v-model="tab" class="mt-6">
          <v-window-item value="products">
              <ProductList />
          </v-window-item>
          <v-window-item value="orders">
              <OrderList
                :orders="orderStore.allOrders" 
                title="Consolidated Sales History" 
                isAdmin 
                showTotal
                :totalValue="orderStore.totalEarnings"
              />
          </v-window-item>
        </v-window>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.v-tab {
  text-transform: none !important;
  font-weight: 600;
}
</style>