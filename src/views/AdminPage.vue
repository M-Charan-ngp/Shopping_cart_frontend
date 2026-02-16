
<script setup>
import { ref } from 'vue';
import { useProductStore } from '@/stores/productStore';
import { useOrderStore } from '@/stores/orderStore';
import ProductList from '@/components/ProductList.vue';
import OrderList from '@/components/OrderList.vue';

const tab = ref('products');
const productStore = useProductStore();
const orderStore = useOrderStore();
</script>

<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12" class="d-flex align-center justify-space-between">
        <h1 class="text-h4 font-weight-bold">Admin Panel</h1>
        <v-btn to=back prepend-icon="mdi-home" variant="text">Back to Store</v-btn>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12">
        <v-tabs v-model="tab" color="primary" align-tabs="start" grow border-bottom>
          <v-tab value="products">
            Manage Products
          </v-tab>
          <v-tab value="orders">
            All Orders
          </v-tab>
        </v-tabs>

        <v-window v-model="tab" class="mt-6">
          <v-window-item value="products">
            <v-fade-transition mode="out-in">
              <ProductList />
            </v-fade-transition>
          </v-window-item>

          <v-window-item value="orders">
            <v-fade-transition mode="out-in">
              <OrderList
                :orders="orderStore.allOrders" 
                title="Consolidated Sales History" 
                isAdmin 
                showTotal
                :totalValue="orderStore.totalEarnings"
              />
            </v-fade-transition>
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