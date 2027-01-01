import { runAdmin } from "@/app/admin/dashboard/run";
import type * as shop from "@/app/admin/dashboard/actions";
import type * as requests from "@/app/admin/dashboard/requests/actions";
import type * as orders from "@/services/adminOrderService";

// The admin's calls to the API. A refusal arrives as an Error with its reason.
type All = typeof shop & typeof requests & typeof orders;
const call = <K extends keyof All>(name: K) =>
  (async (...args: any[]) => {
    const { data, error } = await runAdmin(name, args);
    if (error) throw new Error(error);
    return data;
  }) as All[K];

export const addAdminReply = call("addAdminReply");
export const createBillboard = call("createBillboard");
export const createCategory = call("createCategory");
export const createProduct = call("createProduct");
export const deleteAdminOrder = call("deleteAdminOrder");
export const deleteBillboard = call("deleteBillboard");
export const deleteCategory = call("deleteCategory");
export const deleteProduct = call("deleteProduct");
export const deleteProductRequest = call("deleteProductRequest");
export const deleteReview = call("deleteReview");
export const getAdminOrderById = call("getAdminOrderById");
export const getAdminProduct = call("getAdminProduct");
export const getAdminProducts = call("getAdminProducts");
export const getAllAdminOrders = call("getAllAdminOrders");
export const getAllAdminReviews = call("getAllAdminReviews");
export const getAllCustomers = call("getAllCustomers");
export const getWhatsappConfig = call("getWhatsappConfig");
export const saveWhatsappConfig = call("saveWhatsappConfig");
export const getBillboards = call("getBillboards");
export const getCustomerById = call("getCustomerById");
export const getProductRequestById = call("getProductRequestById");
export const getProductRequests = call("getProductRequests");
export const toggleBillboardActive = call("toggleBillboardActive");
export const updateCategory = call("updateCategory");
export const updateCategoryNav = call("updateCategoryNav");
export const updateOrderStatus = call("updateOrderStatus");
export const updateProduct = call("updateProduct");
export const updateProductRequestStatus = call("updateProductRequestStatus");
export const updateSiteSettings = call("updateSiteSettings");
