<template>
  <v-container height="100vh">
    <v-row justify="center" >
      <v-col cols="12" sm="8" md="4">
        <v-card class="elevation-12 rounded-lg">
          <v-toolbar flat>
            <v-toolbar-title class="text-center w-100">Supermarket</v-toolbar-title>
          </v-toolbar>
          
          <v-card-text class="pa-8">
            <v-btn
              block
              color="surface-variant"
              size="large"
              class="mb-4"
              @click="loginAsAdmin"
            >
              Login as Admin
            </v-btn>

            <v-divider class="my-6">OR</v-divider>

            <div class="text-subtitle-2 mb-2 px-1">Customer</div>
            <div class="d-flex flex-column" style="gap: 12px;">
                <v-btn
                    v-for="u in customerStore.Users"
                    :key="u.id"
                    block
                    color="primary"
                    size="large"
                    @click="loginAsCustomer(u.id)"
                >
                    {{ u.name }}
                </v-btn>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { useCustomerStore } from '@/stores/customerStore';

const router = useRouter();
const customerStore = useCustomerStore();

const loginAsAdmin = () => {
  router.push('/admin');
};

const loginAsCustomer = (userId) => {
  customerStore.getUserById(userId);
  router.push(`/customer/${userId}`);
};
</script>

<style scoped>
.fill-height {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}
</style>