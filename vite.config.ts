import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: 'index.html',
        products: 'products.html',
        cart: 'cart.html',
        login: 'login.html',
        checkout: 'checkout.html',
        thanks: 'thanks.html',
      }
    }
  }
});
