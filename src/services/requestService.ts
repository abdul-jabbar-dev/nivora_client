import { ENV } from "@/lib/env";
import { authHeader } from "@/lib/authHeader";
const API_URL = ENV.NEXT_PUBLIC_API_URL;

export const requestService = {
  getUserRequests: async () => {
    const response = await fetch(`${API_URL}/product-requests/my-requests`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(await authHeader()),
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch product requests');
    }

    return response.json();
  },
};
