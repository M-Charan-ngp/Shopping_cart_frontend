<script setup>
import { useRouter } from 'vuetify/lib/composables/router';
defineProps({
  product: Object
});
defineEmits(['add-to-cart']);
</script>

const logout = () => {
  router.push('/');
};
<template>
  <v-card class="mx-auto flex-column d-flex" height="100%" elevation="2">
    <v-card-item>
      <v-card-title>{{ product.name }}</v-card-title>
      <v-card-subtitle>
        {{ product.category }}
      </v-card-subtitle>
    </v-card-item>

    <v-card-text class="flex-grow-1">
      <div class="text-h6">₹{{ product.price.toFixed(2) }}</div>
      <div :class="product.stock > 0 ? '' : 'text-error'" class="text-caption">
        {{ product.stock > 0 ? `Quantity: ${product.stock}` : 'Out of Stock' }}
      </div>
    </v-card-text>
    <v-card-actions>
      <v-btn
        block
        color="blue"
        variant="elevated"
        :disabled="product.stock <= 0"
        @click="$emit('add-to-cart', product)"
      >
        Add to Cart
      </v-btn>
    </v-card-actions>
  </v-card>
</template>
