<script setup>
import { ref } from 'vue';
import { useProductStore } from '@/stores/productStore';
import ManageProduct from './ManageProduct.vue';

const productStore = useProductStore();
const search = ref('');
const showDialog = ref(false);
const isEditing = ref(false);
const Product = ref({ name: '', price: 0, category: '', stock: 0 });

const headers = [
  { title: 'Product Name', key: 'name'},
  { title: 'Category', key: 'category'},
  { title: 'Price', key: 'price' },
  { title: 'Stock', key: 'stock' },
  { title: 'Actions', key: 'actions'},
];

const openDialog = (item = null) => {
  isEditing.value = !!item;
  Product.value = item ? { ...item } : { name: '', price: 0, category: '', stock: 0 };
  showDialog.value = true;
};

const handleSave = () => {
  isEditing.value ? productStore.editProduct(Product.value) : productStore.addProduct(Product.value);
  showDialog.value = false;
};
</script>
<template>
  <v-container>
    <v-card variant="flat">
      <v-card-title class="d-flex align-center justify-space-between py-4">
        <div class="text-h5 font-weight-bold">Product List</div>
        
        <div class="d-flex align-center" style="gap: 15px;">
          <v-text-field
            v-model="search"
            prepend-inner-icon="mdi-magnify"
            label="Search Products"
            single-line
            hide-details
            density="compact"
            variant="outlined"
            style="width: 300px;"
          ></v-text-field>

          <v-btn color="primary" prepend-icon="mdi-plus" @click="openDialog()">
            Add Product
          </v-btn>
        </div>
      </v-card-title>

      <v-data-table
        :headers.camel="headers"
        :items="productStore.items"
        :search="search"
        :items-per-page="5"
        class="elevation-1"
      >
        <template v-slot:item.category="{ item }">
            {{ item.category }}
        </template>

        <template v-slot:item.price="{ item }">
          ₹{{ item.price.toFixed(2) }}
        </template>

        <template v-slot:item.stock="{ item }">
          <div class="d-flex align-center">
            <v-btn icon="mdi-minus" size="x-small" variant="plain" @click="productStore.adjustStock(item.id, -1)"></v-btn>
            <span class="mx-2 font-weight-medium">
              {{ item.stock }}
            </span>
            <v-btn icon="mdi-plus" size="x-small" variant="plain" @click="productStore.adjustStock(item.id, 1)"></v-btn>
          </div>
        </template>

        <template v-slot:item.actions="{ item }">
          <v-btn icon="mdi-pencil" color="info" variant="text" size="small" @click="openDialog(item)"></v-btn>
          <v-btn icon="mdi-delete" color="error" variant="text" size="small" @click="productStore.deleteProduct(item.id)"></v-btn>
        </template>
      </v-data-table>
    </v-card>

    <ManageProduct 
      v-model="Product" 
      v-model:show="showDialog" 
      :is-edit="isEditing" 
      @save="handleSave" 
    />
  </v-container>
</template>
