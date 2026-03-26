import { apiClient } from './apiClient';
import type { VerifyRazorpayPayload } from '@/types';

// ─── Purchase ─────────────────────────────────────

export const purchaseService = {
  createCheckoutSession: (courseId: string) =>
    apiClient.post('/purchase/checkout/create-checkout-session', { courseId }),

  getCourseWithStatus: (courseId: string) =>
    apiClient.get(`/purchase/course/${courseId}/detail-with-status`),

  getMyPurchases: () =>
    apiClient.get('/purchase'),
};

// ─── Razorpay ─────────────────────────────────────

export const razorpayService = {
  createOrder: (courseId: string, amount: number) =>
    apiClient.post('/razorpay/create-order', { courseId, amount }),

  verifyPayment: (payload: VerifyRazorpayPayload) =>
    apiClient.post('/razorpay/verify-payment', payload),
};

// ─── Progress ─────────────────────────────────────

export const progressService = {
  getCourseProgress: (courseId: string) =>
    apiClient.get(`/progress/${courseId}`),

  markLectureComplete: (courseId: string, lectureId: string) =>
    apiClient.patch(`/progress/${courseId}/lectures/${lectureId}`),

  markCourseComplete: (courseId: string) =>
    apiClient.patch(`/progress/${courseId}/complete`),

  resetProgress: (courseId: string) =>
    apiClient.patch(`/progress/${courseId}/reset`),
};