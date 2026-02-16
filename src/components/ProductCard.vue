<template>
  <v-card class="mx-auto flex-column d-flex" height="100%" elevation="2">
    <v-card-item>
      <v-card-title>{{ product.name }}</v-card-title>
      <v-card-subtitle>
        {{ product.category }}
      </v-card-subtitle>
    </v-card-item>

    <v-card-text class="flex-grow-1">
      <div class="text-h6 text-success">₹{{ product.price.toFixed(2) }}</div>
      <div :class="product.stock > 0 ? 'text-grey' : 'text-error'" class="text-caption">
        {{ product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock' }}
      </div>
    </v-card-text>

    <v-divider></v-divider>

    <v-card-actions>
      <v-btn
        block
        color="blue-darken-4"
        prepend-icon="mdi-cart-plus"
        variant="elevated"
        :disabled="product.stock <= 0"
        @click="$emit('add-to-cart', product)"
      >
        Add to Cart
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup>
defineProps({
  product: Object
});
defineEmits(['add-to-cart']);
</script>