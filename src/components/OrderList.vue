<script setup>
defineProps({
  orders: Array,
  title: { type: String, default: 'Orders' },
  isAdmin: Boolean,
  showTotal: Boolean,
  totalValue: Number
});
</script>

<template>
  <v-card variant="outlined" class="mt-4">
    <v-card-title class="bg-grey-lighten-4 d-flex justify-space-between align-center text-center">
      <span style="text-align: center;">{{ title }}</span>
    </v-card-title>

    <v-table>
      <thead>
        <tr>
          <th>Order ID</th>
          <th v-if="isAdmin">Customer ID</th>
          <th>Items</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="order in orders" :key="order.id">
          <td><code class="text-caption">{{ order.id }}</code></td>
          <td v-if="isAdmin">{{ order.customerId }}</td>
          <td>
            <v-menu location="bottom">
              <template v-slot:activator="{ props }">
                <v-btn size="small" variant="text" color="primary" v-bind="props">
                  View Items ({{ order.items.length }})
                </v-btn>
              </template>
              <v-list density="compact">
                <v-list-item v-for="item in order.items" :key="item.id">
                  <v-list-item-title>{{ item.name }} x {{ item.quantity }}</v-list-item-title>
                  <v-list-item-subtitle>₹{{ (item.price * item.quantity).toFixed(2) }}</v-list-item-subtitle>
                </v-list-item>
              </v-list>
            </v-menu>
          </td>
          <td class="font-weight-bold">₹{{ order.total.toFixed(2) }}</td>
        </tr>
        <tr v-if="orders.length === 0">
          <td colspan="5" class="text-center py-4 text-grey">No orders found.</td>
        </tr>
        <tr colspan="3" style="align-items: center;">
            <td v-if="isAdmin" >Total Amount:  ₹{{ totalValue }}</td>
        </tr>
      </tbody>
    </v-table>
  </v-card>
</template>

