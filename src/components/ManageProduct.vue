
<script setup>
defineProps({
  modelValue: Object,
  show: Boolean,
  isEdit: Boolean
});
defineEmits(['update:show', 'save']);
</script>
<template>
  <v-dialog :model-value="show" @update:model-value="$emit('update:show', $event)" max-width="500px">
    <v-card>
      <v-card-title class="text-h5">
        {{ isEdit ? 'Edit Product' : 'New Product' }}
      </v-card-title>

      <v-card-text>
        <v-row dense>
          <v-col cols="12">
            <v-text-field v-model="modelValue.name" label="Product Name"></v-text-field>
          </v-col>
          <v-col cols="6">
            <v-text-field v-model.number="modelValue.price" label="Price" prefix="₹" type="number"></v-text-field>
          </v-col>
          <v-col cols="6">
            <v-select v-model="modelValue.category" :items="['Fruits', 'Dairy', 'Bakery', 'Beverages']" label="Category"></v-select>
          </v-col>
          <v-col cols="12">
            <v-text-field v-model.number="modelValue.stock" label="Stock" type="number"></v-text-field>
          </v-col>
        </v-row>
      </v-card-text>

      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn variant="text" @click="$emit('update:show', false)">Cancel</v-btn>
        <v-btn color="success" variant="elevated" @click="$emit('save')">Save</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
