import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { purchaseService, razorpayService, progressService } from '@/services/purchaseService';
import type {
  PurchasedCourse,
  CourseWithPurchaseStatus,
  RazorpayOrderResponse,
  VerifyRazorpayPayload,
  CourseProgress,
} from '@/types';

// ─── State ────────────────────────────────────────────────────────────────────

interface PurchaseState {
  purchasedCourses: PurchasedCourse[];
  currentCourseStatus: CourseWithPurchaseStatus | null;
  checkoutUrl: string | null;
  razorpayOrder: RazorpayOrderResponse | null;
  courseProgress: CourseProgress | null;
  loading: boolean;
  error: string | null;
}

const initialState: PurchaseState = {
  purchasedCourses: [],
  currentCourseStatus: null,
  checkoutUrl: null,
  razorpayOrder: null,
  courseProgress: null,
  loading: false,
  error: null,
};

// ─── Thunks ───────────────────────────────────────────────────────────────────

export const createCheckoutSession = createAsyncThunk(
  'purchase/createCheckout',
  async (courseId: string, { rejectWithValue }) => {
    try {
      const res = await purchaseService.createCheckoutSession(courseId);
      return res.data!.checkoutUrl;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchCourseWithStatus = createAsyncThunk(
  'purchase/fetchCourseStatus',
  async (courseId: string, { rejectWithValue }) => {
    try {
      const res = await purchaseService.getCourseWithStatus(courseId);
      return res.data!;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchMyPurchases = createAsyncThunk(
  'purchase/fetchMyPurchases',
  async (_, { rejectWithValue }) => {
    try {
      const res = await purchaseService.getMyPurchases();
      return res.data!.courses;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const createRazorpayOrder = createAsyncThunk(
  'purchase/createRazorpayOrder',
  async ({ courseId, amount }: { courseId: string; amount: number }, { rejectWithValue }) => {
    try {
      const res = await razorpayService.createOrder(courseId, amount);
      return res.data!;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const verifyRazorpayPayment = createAsyncThunk(
  'purchase/verifyRazorpay',
  async (payload: VerifyRazorpayPayload, { rejectWithValue }) => {
    try {
      await razorpayService.verifyPayment(payload);
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchCourseProgress = createAsyncThunk(
  'purchase/fetchProgress',
  async (courseId: string, { rejectWithValue }) => {
    try {
      const res = await progressService.getCourseProgress(courseId);
      return res.data!.progress;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const markLectureComplete = createAsyncThunk(
  'purchase/markLectureComplete',
  async ({ courseId, lectureId }: { courseId: string; lectureId: string }, { rejectWithValue }) => {
    try {
      const res = await progressService.markLectureComplete(courseId, lectureId);
      return res.data!.progress;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const markCourseComplete = createAsyncThunk(
  'purchase/markCourseComplete',
  async (courseId: string, { rejectWithValue }) => {
    try {
      const res = await progressService.markCourseComplete(courseId);
      return res.data!.progress;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const resetProgress = createAsyncThunk(
  'purchase/resetProgress',
  async (courseId: string, { rejectWithValue }) => {
    try {
      const res = await progressService.resetProgress(courseId);
      return res.data!.progress;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

// ─── Slice ────────────────────────────────────────────────────────────────────

const purchaseSlice = createSlice({
  name: 'purchase',
  initialState,
  reducers: {
    clearCheckoutUrl: (state) => { state.checkoutUrl = null; },
    clearRazorpayOrder: (state) => { state.razorpayOrder = null; },
    clearError: (state) => { state.error = null; },
  },
  extraReducers: (builder) => {
    const pending = (state: PurchaseState) => { state.loading = true; state.error = null; };
    const rejected = (state: PurchaseState, action: PayloadAction<unknown>) => {
      state.loading = false;
      state.error = action.payload as string;
    };
    const progressFulfilled = (state: PurchaseState, action: PayloadAction<CourseProgress>) => {
      state.loading = false;
      state.courseProgress = action.payload;
    };

    builder
      .addCase(createCheckoutSession.pending, pending)
      .addCase(createCheckoutSession.fulfilled, (state, action) => {
        state.loading = false;
        state.checkoutUrl = action.payload;
      })
      .addCase(createCheckoutSession.rejected, rejected)

      .addCase(fetchCourseWithStatus.pending, pending)
      .addCase(fetchCourseWithStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.currentCourseStatus = action.payload;
      })
      .addCase(fetchCourseWithStatus.rejected, rejected)

      .addCase(fetchMyPurchases.pending, pending)
      .addCase(fetchMyPurchases.fulfilled, (state, action) => {
        state.loading = false;
        state.purchasedCourses = action.payload;
      })
      .addCase(fetchMyPurchases.rejected, rejected)

      .addCase(createRazorpayOrder.pending, pending)
      .addCase(createRazorpayOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.razorpayOrder = action.payload;
      })
      .addCase(createRazorpayOrder.rejected, rejected)

      .addCase(verifyRazorpayPayment.pending, pending)
      .addCase(verifyRazorpayPayment.fulfilled, (state) => { state.loading = false; })
      .addCase(verifyRazorpayPayment.rejected, rejected)

      .addCase(fetchCourseProgress.pending, pending)
      .addCase(fetchCourseProgress.fulfilled, progressFulfilled)
      .addCase(fetchCourseProgress.rejected, rejected)

      .addCase(markLectureComplete.pending, pending)
      .addCase(markLectureComplete.fulfilled, progressFulfilled)
      .addCase(markLectureComplete.rejected, rejected)

      .addCase(markCourseComplete.pending, pending)
      .addCase(markCourseComplete.fulfilled, progressFulfilled)
      .addCase(markCourseComplete.rejected, rejected)

      .addCase(resetProgress.pending, pending)
      .addCase(resetProgress.fulfilled, progressFulfilled)
      .addCase(resetProgress.rejected, rejected);
  },
});

export const { clearCheckoutUrl, clearRazorpayOrder, clearError } = purchaseSlice.actions;
export default purchaseSlice.reducer;