

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useProductStore } from '@/stores/productStore';
import { useCustomerStore } from '@/stores/customerStore';
import { useOrderStore } from '@/stores/orderStore';
import ProductCard from '@/components/ProductCard.vue';
import OrderList from '@/components/OrderList.vue';

const route = useRoute();
const productStore = useProductStore();
const customerStore = useCustomerStore();
const orderStore = useOrderStore();

const cartDialog = ref(false);
const orderDialog = ref(false);

const syncUser = () => {
  const userId = route.params.id;
  customerStore.getUserById(userId);
};

onMounted(syncUser);

const selectedCategory = ref(null);
const categories = ['Fruits', 'Dairy', 'Bakery', 'Beverages'];

const filteredProducts = computed(() => {
  if (!selectedCategory.value) return productStore.items;
  return productStore.items.filter(p => p.category === selectedCategory.value);
});

const myOrders = computed(() => 
  orderStore.getOrdersByCustomerId(route.params.id)
);

const handleCheckout = () => {
  const newOrder = {
    customerId: route.params.id,
    items: [...customerStore.cart],
    total: customerStore.cartTotal
  };

  orderStore.placeOrder(newOrder);

  customerStore.cart.forEach(item => {
    productStore.reduceStock(item.id, item.quantity);
  });

  customerStore.clearCart();
  cartDialog.value = false;
  alert(`Order placed successfully!`);
};
</script><template>
  <v-container fluid>
    <v-app-bar color="primary" flat>
      <v-app-bar-title>Supermarket App</v-app-bar-title>
      
      <v-btn prepend-icon="mdi-history" @click="orderDialog = true">
        My Orders
      </v-btn>

      <v-btn prepend-icon="mdi-cart" class="mr-2" @click="cartDialog = true">Cart
      </v-btn>

      <v-btn v-if="customerStore.isAdmin" to="/" variant="outlined" class="ml-2">
        Admin
      </v-btn>
    </v-app-bar>

    <v-row class="mt-4">
      <v-col cols="12">
        <div class="d-flex align-center justify-space-between mb-4">
          <div>
            <h2 class="text-h5 pt-5">Hello, {{ customerStore.user?.name }}</h2>
          </div>
          <v-select
            v-model="selectedCategory"
            :items="categories"
            label="Filter Category"
            variant="outlined"
            density="compact"
            hide-details
            style="max-width: 250px"
            clearable
          ></v-select>
        </div>
      </v-col>

      <v-col 
        v-for="product in filteredProducts" 
        :key="product.id" 
        cols="12" sm="6" md="4" lg="3"
      >
        <ProductCard 
          :product="product" 
          @add-to-cart="customerStore.addToCart" 
        />
      </v-col>
    </v-row>

    <v-dialog v-model="cartDialog" max-width="500px">
      <v-card>
        <v-card-title class="bg-primary text-white d-flex justify-space-between">
          <span>Your Shopping Cart</span>
          <v-btn icon="mdi-close" variant="text" @click="cartDialog = false"></v-btn>
        </v-card-title>
        
        <v-card-text class="pa-0">
          <v-list v-if="customerStore.cart.length > 0">
            <v-list-item v-for="item in customerStore.cart" :key="item.id">
              <v-list-item-title>{{ item.name }}</v-list-item-title>
              <v-list-item-subtitle>${{ item.price }} x {{ item.quantity }}</v-list-item-subtitle>
              <template v-slot:append>
                <div class="font-weight-bold">${{ (item.price * item.quantity).toFixed(2) }}</div>
                <v-btn icon="mdi-delete-outline" variant="text" color="error" size="small" @click="customerStore.removeFromCart(item.id)"></v-btn>
              </template>
            </v-list-item>
          </v-list>
          <div v-else class="text-center py-10 text-grey">
            <v-icon size="48">mdi-cart-outline</v-icon>
            <p>Your cart is currently empty.</p>
          </div>
        </v-card-text>

        <v-divider></v-divider>
        <v-card-actions class="pa-4 flex-column">
          <div class="d-flex justify-space-between w-100 mb-4 px-2 text-h6">
            <span>Total Payable:</span>
            <span>${{ customerStore.cartTotal.toFixed(2) }}</span>
          </div>
          <v-btn 
            block 
            color="success" 
            size="large" 
            variant="elevated"
            :disabled="customerStore.cart.length === 0"
            @click="handleCheckout"
          >
            Confirm Purchase
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="orderDialog" max-width="800px">
      <v-card>
        <v-card-title class="d-flex justify-space-between align-center pa-4">
          <span class="text-h5">Purchase History</span>
          <v-btn icon="mdi-close" variant="text" @click="orderDialog = false"></v-btn>
        </v-card-title>
        <v-card-text>
          <OrderList 
            :orders="myOrders" 
            title="Recent Orders" 
            :isAdmin="false"
          />
        </v-card-text>
      </v-card>
    </v-dialog>

  </v-container>
</template>