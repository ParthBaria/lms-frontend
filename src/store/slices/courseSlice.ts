import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { courseService } from '@/services/courseService';
import type {
  Course,
  CourseSearchParams,
  CourseSearchResult,
  CreateCoursePayload,
  UpdateCoursePayload,
  AddLecturePayload,
  Lecture,
} from '@/types';

// ─── State ────────────────────────────────────────────────────────────────────

interface CourseState {
  publishedCourses: Course[];
  searchResults: CourseSearchResult | null;
  myCourses: Course[];           // instructor's courses
  currentCourse: Course | null;
  currentLectures: Lecture[];
  loading: boolean;
  error: string | null;
}

const initialState: CourseState = {
  publishedCourses: [],
  searchResults: null,
  myCourses: [],
  currentCourse: null,
  currentLectures: [],
  loading: false,
  error: null,
};

// ─── Thunks ───────────────────────────────────────────────────────────────────

export const fetchPublishedCourses = createAsyncThunk(
  'course/fetchPublished',
  async (_, { rejectWithValue }) => {
    try {
      const res = await courseService.getPublished();
      return res.data!.courses;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const searchCourses = createAsyncThunk(
  'course/search',
  async (params: CourseSearchParams, { rejectWithValue }) => {
    try {
      const res = await courseService.search(params);
      return res.data!;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchCourseById = createAsyncThunk(
  'course/fetchById',
  async (courseId: string, { rejectWithValue }) => {
    try {
      const res = await courseService.getCourseById(courseId);
      return res.data!.course;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchLectures = createAsyncThunk(
  'course/fetchLectures',
  async (courseId: string, { rejectWithValue }) => {
    try {
      const res = await courseService.getLectures(courseId);
      return res.data!.lectures;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchMyCourses = createAsyncThunk(
  'course/fetchMyCourses',
  async (_, { rejectWithValue }) => {
    try {
      const res = await courseService.getMyCourses();
      return res.data!.courses;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const createCourse = createAsyncThunk(
  'course/create',
  async (payload: CreateCoursePayload, { rejectWithValue }) => {
    try {
      const res = await courseService.createCourse(payload);
      return res.data!.course;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const updateCourse = createAsyncThunk(
  'course/update',
  async ({ courseId, payload }: { courseId: string; payload: UpdateCoursePayload }, { rejectWithValue }) => {
    try {
      const res = await courseService.updateCourse(courseId, payload);
      return res.data!.course;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const addLecture = createAsyncThunk(
  'course/addLecture',
  async ({ courseId, payload }: { courseId: string; payload: AddLecturePayload }, { rejectWithValue }) => {
    try {
      const res = await courseService.addLecture(courseId, payload);
      return res.data!.lecture;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

// ─── Slice ────────────────────────────────────────────────────────────────────

const courseSlice = createSlice({
  name: 'course',
  initialState,
  reducers: {
    clearCurrentCourse: (state) => {
      state.currentCourse = null;
      state.currentLectures = [];
    },
    clearError: (state) => { state.error = null; },
    clearSearchResults: (state) => { state.searchResults = null; },
  },
  extraReducers: (builder) => {
    const pending = (state: CourseState) => { state.loading = true; state.error = null; };
    const rejected = (state: CourseState, action: PayloadAction<unknown>) => {
      state.loading = false;
      state.error = action.payload as string;
    };

    builder
      .addCase(fetchPublishedCourses.pending, pending)
      .addCase(fetchPublishedCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.publishedCourses = action.payload;
      })
      .addCase(fetchPublishedCourses.rejected, rejected)

      .addCase(searchCourses.pending, pending)
      .addCase(searchCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.searchResults = action.payload;
      })
      .addCase(searchCourses.rejected, rejected)

      .addCase(fetchCourseById.pending, pending)
      .addCase(fetchCourseById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentCourse = action.payload;
      })
      .addCase(fetchCourseById.rejected, rejected)

      .addCase(fetchLectures.pending, pending)
      .addCase(fetchLectures.fulfilled, (state, action) => {
        state.loading = false;
        state.currentLectures = action.payload;
      })
      .addCase(fetchLectures.rejected, rejected)

      .addCase(fetchMyCourses.pending, pending)
      .addCase(fetchMyCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.myCourses = action.payload;
      })
      .addCase(fetchMyCourses.rejected, rejected)

      .addCase(createCourse.pending, pending)
      .addCase(createCourse.fulfilled, (state, action) => {
        state.loading = false;
        state.myCourses.unshift(action.payload);
      })
      .addCase(createCourse.rejected, rejected)

      .addCase(updateCourse.pending, pending)
      .addCase(updateCourse.fulfilled, (state, action) => {
        state.loading = false;
        const idx = state.myCourses.findIndex((c) => c._id === action.payload._id);
        if (idx !== -1) state.myCourses[idx] = action.payload;
        if (state.currentCourse?._id === action.payload._id) state.currentCourse = action.payload;
      })
      .addCase(updateCourse.rejected, rejected)

      .addCase(addLecture.pending, pending)
      .addCase(addLecture.fulfilled, (state, action) => {
        state.loading = false;
        state.currentLectures.push(action.payload);
      })
      .addCase(addLecture.rejected, rejected);
  },
});

export const { clearCurrentCourse, clearError, clearSearchResults } = courseSlice.actions;
export default courseSlice.reducer;