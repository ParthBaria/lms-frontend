import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { authService } from '@/services/authService';
import type { User, SignupPayload, SigninPayload, ChangePasswordPayload, UpdateProfilePayload } from '@/types';

// ─── State ────────────────────────────────────────────────────────────────────

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

// ─── Thunks ───────────────────────────────────────────────────────────────────

export const signup = createAsyncThunk(
  'auth/signup',
  async (payload: SignupPayload, { rejectWithValue }) => {
    try {
      const res = await authService.signup(payload);
      return res.data!.user;
    } catch (err: any) {
      return rejectWithValue(err.message ?? 'Signup failed');
    }
  }
);

export const signin = createAsyncThunk(
  'auth/signin',
  async (payload: SigninPayload, { rejectWithValue }) => {
    try {
      const res = await authService.signin(payload);
      return res.data!.user;
    } catch (err: any) {
      return rejectWithValue(err.message ?? 'Signin failed');
    }
  }
);

export const signout = createAsyncThunk('auth/signout', async (_, { rejectWithValue }) => {
  try {
    await authService.signout();
  } catch (err: any) {
    return rejectWithValue(err.message ?? 'Signout failed');
  }
});

export const fetchProfile = createAsyncThunk('auth/fetchProfile', async (_, { rejectWithValue }) => {
  try {
    const res = await authService.getProfile();
    return res.data!.user;
  } catch (err: any) {
    return rejectWithValue(err.message ?? 'Failed to fetch profile');
  }
});

export const updateProfile = createAsyncThunk(
  'auth/updateProfile',
  async (payload: UpdateProfilePayload, { rejectWithValue }) => {
    try {
      const res = await authService.updateProfile(payload);
      return res.data!.user;
    } catch (err: any) {
      return rejectWithValue(err.message ?? 'Profile update failed');
    }
  }
);

export const changePassword = createAsyncThunk(
  'auth/changePassword',
  async (payload: ChangePasswordPayload, { rejectWithValue }) => {
    try {
      await authService.changePassword(payload);
    } catch (err: any) {
      return rejectWithValue(err.message ?? 'Password change failed');
    }
  }
);

export const deleteAccount = createAsyncThunk('auth/deleteAccount', async (_, { rejectWithValue }) => {
  try {
    await authService.deleteAccount();
  } catch (err: any) {
    return rejectWithValue(err.message ?? 'Account deletion failed');
  }
});

// ─── Slice ────────────────────────────────────────────────────────────────────

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => { state.error = null; },
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
  },
  extraReducers: (builder) => {
    // Helper
    const pending = (state: AuthState) => { state.loading = true; state.error = null; };
    const rejected = (state: AuthState, action: PayloadAction<unknown>) => {
      state.loading = false;
      state.error = action.payload as string;
    };

    builder
      // signup
      .addCase(signup.pending, pending)
      .addCase(signup.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(signup.rejected, rejected)

      // signin
      .addCase(signin.pending, pending)
      .addCase(signin.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(signin.rejected, rejected)

      // signout
      .addCase(signout.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.loading = false;
      })

      // fetchProfile
      .addCase(fetchProfile.pending, pending)
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(fetchProfile.rejected, (state) => {
        state.loading = false;
        state.user = null;
        state.isAuthenticated = false;
      })

      // updateProfile
      .addCase(updateProfile.pending, pending)
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(updateProfile.rejected, rejected)

      // changePassword
      .addCase(changePassword.pending, pending)
      .addCase(changePassword.fulfilled, (state) => { state.loading = false; })
      .addCase(changePassword.rejected, rejected)

      // deleteAccount
      .addCase(deleteAccount.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
      });
  },
});

export const { clearError, setUser } = authSlice.actions;
export default authSlice.reducer;