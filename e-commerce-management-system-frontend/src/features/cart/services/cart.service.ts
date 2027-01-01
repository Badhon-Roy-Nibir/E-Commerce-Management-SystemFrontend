import { apiClient } from '@/lib/api/client';

/**
 * Cart API adapter. Keep backend endpoint differences isolated here.
 * Current starter uses the conventional routes below; align them with your NestJS
 * Cart/CartItem controllers before enabling live mode.
 */
export const cartService = {
  async getCart(userId: number) {
    const { data } = await apiClient.get(`/carts/user/${userId}`);
    return data?.data ?? data;
  },
  async addItem(cartId: number, productId: number, quantity: number) {
    const { data } = await apiClient.post('/cartitems', { cartId, productId, quantity });
    return data;
  },
  async updateItem(itemId: number, quantity: number) {
    const { data } = await apiClient.patch(`/cartitems/${itemId}`, { quantity });
    return data;
  },
  async removeItem(itemId: number) {
    const { data } = await apiClient.delete(`/cartitems/${itemId}`);
    return data;
  },
};
