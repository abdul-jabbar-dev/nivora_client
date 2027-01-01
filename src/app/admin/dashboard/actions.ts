"use server";

import { revalidatePath } from "next/cache";
import { ENV } from "@/lib/env";
import { getAuthHeaders } from "@/lib/apiAuth";

const API_URL = ENV.NEXT_PUBLIC_API_URL;

export async function getProductWithAnalytics(id: string) {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_URL}/products/${id}/analytics`, {
    headers: { ...headers },
    cache: "no-store"
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to fetch product analytics");
  }

  return response.json();
}

export async function createCategory(data: { name: string; slug: string; imageUrl?: string|null; parentId?: string|null; showNav?: boolean }) {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_URL}/products/categories`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to create category");
  }

  revalidatePath("/admin/dashboard/categories");
  return response.json();
}

export async function createProduct(data: any) {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_URL}/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to create product");
  }

  revalidatePath("/admin/dashboard/products");
  return response.json();
}

export async function updateProduct(id: string, data: any) {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_URL}/products/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to update product");
  }

  revalidatePath("/admin/dashboard/products");
  return response.json();
}

export async function deleteProduct(id: string) {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_URL}/products/${id}`, {
    method: "DELETE",
    headers: {
      ...headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to delete product");
  }

  revalidatePath("/admin/dashboard/products");
  return response.json();
}

export async function createBillboard(data: any) {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_URL}/billboards`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to create billboard");
  }

  revalidatePath("/admin/dashboard/billboards");
  return response.json();
}

export async function deleteBillboard(id: string) {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_URL}/billboards/${id}`, {
    method: "DELETE",
    headers: {
      ...headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to delete billboard");
  }

  revalidatePath("/admin/dashboard/billboards");
  return response.json();
}

export async function getBillboards() {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_URL}/billboards/admin`, {
    headers: { ...headers },
    cache: "no-store",
  });
  
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Failed to fetch billboards: ${response.status} ${response.statusText} - ${text}`);
  }
  
  return response.json();
}

export async function toggleBillboardActive(id: string, currentVal: boolean) {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_URL}/billboards/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: JSON.stringify({ isActive: !currentVal }),
  });
  
  if (!response.ok) {
    throw new Error("Failed to toggle billboard");
  }
  
  revalidatePath("/admin/dashboard/billboards");
  return response.json();
}

export async function updateCategoryNav(id: string, showNav: boolean) {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_URL}/products/categories/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: JSON.stringify({ showNav }),
  });
  
  if (!response.ok) {
    throw new Error("Failed to update category");
  }
  
  revalidatePath("/admin/dashboard/categories");
  return response.json();
}

export async function updateCategory(id: string, data: { name?: string; slug?: string; imageUrl?: string | null; parentId?: string | null; showNav?: boolean }) {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_URL}/products/categories/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to update category");
  }

  revalidatePath("/admin/dashboard/categories");
  return response.json();
}

export async function deleteCategory(id: string) {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_URL}/products/categories/${id}`, {
    method: "DELETE",
    headers: {
      ...headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to delete category");
  }

  revalidatePath("/admin/dashboard/categories");
  return response.json();
}

export async function getAllCustomers(page = 1, limit = 20, role?: string) {
  const headers = await getAuthHeaders();
  const url = new URL(`${API_URL}/users/admin/all`);
  url.searchParams.set("page", page.toString());
  url.searchParams.set("limit", limit.toString());
  if (role && role !== "ALL") {
    url.searchParams.set("role", role);
  }
  const response = await fetch(url.toString(), {
    headers: { ...headers },
    cache: "no-store",
  });
  
  if (!response.ok) {
    throw new Error("Failed to fetch customers");
  }
  
  return response.json();
}

export async function getCustomerById(id: string) {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_URL}/users/admin/${id}`, {
    headers: { ...headers },
    cache: "no-store",
  });
  
  if (!response.ok) {
    throw new Error("Failed to fetch customer details");
  }
  
  return response.json();
}

export async function getDashboardStats() {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_URL}/orders/admin/dashboard-stats`, {
    headers: {
      ...headers,
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });
  
  if (!response.ok) {
    throw new Error("Failed to fetch dashboard stats");
  }
  
  return response.json();
}

export async function updateSiteSettings(data: any) {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_URL}/site-settings`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to update site settings");
  }

  revalidatePath("/admin/dashboard/settings");
  return response.json();
}

async function adminRequest(path: string, init: RequestInit = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(await getAuthHeaders()) },
    cache: "no-store",
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
}

// These include hidden products and supplier details, which the public API leaves out.
export async function getAdminProducts(page: number, limit: number, filter?: string) {
  const query = new URLSearchParams({ page: String(page), limit: String(limit), ...(filter && { filter }) });
  return adminRequest(`/products/admin/list?${query}`);
}

export async function getAdminProduct(id: string) {
  return adminRequest(`/products/admin/${encodeURIComponent(id)}`);
}

export async function getAllAdminReviews(page = 1, limit = 20, rating?: number) {
  return adminRequest(`/reviews/admin/all?page=${page}&limit=${limit}${rating ? `&rating=${rating}` : ""}`);
}

export async function addAdminReply(reviewId: string, reply: string) {
  return adminRequest(`/reviews/${encodeURIComponent(reviewId)}/reply`, { method: "PATCH", body: JSON.stringify({ reply }) });
}

export async function deleteReview(reviewId: string) {
  return adminRequest(`/reviews/${encodeURIComponent(reviewId)}`, { method: "DELETE" });
}

export async function getSubscribers(): Promise<{ id: string; email: string; createdAt: string }[]> {
  return adminRequest("/newsletter");
}

export async function getWhatsappConfig() {
  return adminRequest("/whatsapp-config");
}

export async function saveWhatsappConfig(data: Record<string, unknown>) {
  return adminRequest("/whatsapp-config", { method: "PUT", body: JSON.stringify(data) });
}
