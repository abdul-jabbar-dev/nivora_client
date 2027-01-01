"use server";

import { ENV } from "@/lib/env";
import { getAuthHeaders } from "@/lib/apiAuth";

const API_URL = ENV.NEXT_PUBLIC_API_URL;

const fetchWithAdminKey = async (url: string, options: RequestInit = {}) => {
  const authHeaders = await getAuthHeaders();
  const headers = new Headers(options.headers);
  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  for (const [key, value] of Object.entries(authHeaders)) {
    if (value) {
      headers.set(key, value);
    }
  }

  return fetch(`${API_URL}${url}`, {
    ...options,
    headers,
  });
};

export async function getAllAdminOrders(page = 1, limit = 20, status?: string) {
  let url = `/orders/admin/all?page=${page}&limit=${limit}`;
  if (status) {
    url += `&status=${status}`;
  }
  const response = await fetchWithAdminKey(url);
  if (!response.ok) throw new Error('Failed to fetch admin orders');
  return response.json();
}

export async function getAdminOrderById(orderId: string) {
  const response = await fetchWithAdminKey(`/orders/admin/${orderId}`);
  if (!response.ok) throw new Error('Failed to fetch admin order details');
  return response.json();
}

export async function updateOrderStatus(orderId: string, status: string, note?: string) {
  const response = await fetchWithAdminKey(`/orders/admin/${orderId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status, note })
  });
  if (!response.ok) throw new Error('Failed to update order status');
  return response.json();
}

export async function deleteAdminOrder(orderId: string) {
  const response = await fetchWithAdminKey(`/orders/admin/${orderId}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to delete order');
  }
  return response.json();
}
