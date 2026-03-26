// ─── Auth & User ─────────────────────────────────────────────────────────────

export type UserRole = 'student' | 'instructor' | 'admin';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  bio?: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SignupPayload {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}

export interface SigninPayload {
  email: string;
  password: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

export interface UpdateProfilePayload {
  name?: string;
  email?: string;
  bio?: string;
  avatar?: File;
}

// ─── Course ───────────────────────────────────────────────────────────────────

export type CourseLevel = 'beginner' | 'intermediate' | 'advanced';

export interface Lecture {
  _id: string;
  title: string;
  description?: string;
  isPreview: boolean;
  videoUrl?: string;
  duration?: number;
  order: number;
}

export interface Course {
  _id: string;
  title: string;
  subtitle?: string;
  description?: string;
  category: string;
  level: CourseLevel;
  price: number;
  thumbnail: string;
  instructor: User;
  lectures: Lecture[];
  enrolledStudents: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CourseSearchParams {
  query?: string;
  categories?: string;
  level?: CourseLevel;
  priceRange?: string;
  sortBy?: 'newest' | 'oldest' | 'price-low' | 'price-high';
  page?: number;
  limit?: number;
}

export interface CourseSearchResult {
  courses: Course[];
  total: number;
  page: number;
  totalPages: number;
}

export interface CreateCoursePayload {
  title: string;
  subtitle?: string;
  description?: string;
  category: string;
  level?: CourseLevel;
  price: number;
  thumbnail: File;
}

export interface UpdateCoursePayload {
  title?: string;
  subtitle?: string;
  description?: string;
  category?: string;
  level?: CourseLevel;
  price?: number;
  thumbnail?: File;
}

export interface AddLecturePayload {
  title: string;
  description?: string;
  isPreview?: boolean;
  video: File;
}

// ─── Purchase ─────────────────────────────────────────────────────────────────

export interface PurchasedCourse extends Course {
  purchasedAt: string;
}

export interface CourseWithPurchaseStatus {
  course: Course;
  isPurchased: boolean;
  purchasedAt?: string;
}

export interface CheckoutSessionResponse {
  checkoutUrl: string;
}

// ─── Razorpay ─────────────────────────────────────────────────────────────────

export interface RazorpayOrderResponse {
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
}

export interface VerifyRazorpayPayload {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

// ─── Progress ─────────────────────────────────────────────────────────────────

export interface LectureProgress {
  lectureId: string;
  isCompleted: boolean;
  completedAt?: string;
}

export interface CourseProgress {
  courseId: string;
  completionPercentage: number;
  isCompleted: boolean;
  lectureProgress: LectureProgress[];
}

// ─── API Response ─────────────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  status?: 'fail' | 'error';
}

export interface ApiError {
  success: false;
  status: 'fail' | 'error';
  message: string;
}