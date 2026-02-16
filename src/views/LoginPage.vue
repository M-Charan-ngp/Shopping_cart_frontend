<template>
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="4">
        <v-card class="elevation-12 rounded-lg">
          <v-toolbar color="primary" dark flat>
            <v-toolbar-title class="text-center w-100">Supermarket Portal</v-toolbar-title>
          </v-toolbar>
          
          <v-card-text class="pa-8">
            <div class="text-center mb-6">
              <p class="text-caption text-grey">Login</p>
            </div>

            <v-btn
              block
              color="surface-variant"
              size="large"
              prepend-icon="mdi-shield-account"
              class="mb-4"
              @click="loginAsAdmin"
            >
              Login as Admin
            </v-btn>

            <v-divider class="my-6">OR</v-divider>

            <div class="text-subtitle-2 mb-2 px-1">Customer Profiles</div>
            <v-list border rounded>
              <v-list-item
                v-for="u in customerStore.Users"
                :key="u.id"
                :title="u.name"
                :subtitle="u.email"
                @click="loginAsCustomer(u.id)"
                link
              >
                <template v-slot:prepend>
                  <v-avatar color="primary-lighten-4">
                    <v-icon color="primary">mdi-account</v-icon>
                  </v-avatar>
                </template>
                <template v-slot:append>
                  <v-icon icon="mdi-chevron-right"></v-icon>
                </template>
              </v-list-item>
            </v-list>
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