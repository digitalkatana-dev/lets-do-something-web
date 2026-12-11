import {
  createAsyncThunk,
  createEntityAdapter,
  createSlice,
} from '@reduxjs/toolkit';
import { PURGE } from 'redux-persist';
import { setEvents } from './calendarSlice';
import doSomethingApi from '../../api/doSomethingApi';

export const userRegistration = createAsyncThunk(
  'user/register',
  async (userData, { rejectWithValue }) => {
    try {
      const res = await doSomethingApi.post('/api/users/register', userData);
      const { token, ...others } = res.data;
      localStorage.setItem('token', token);
      return { ...others };
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const userAuth = createAsyncThunk(
  'user/login',
  async (userData, { rejectWithValue, dispatch }) => {
    try {
      const res = await doSomethingApi.post('/api/users/login', userData);
      const { token, events, currents, ...others } = res.data;
      localStorage.setItem('token', token);
      dispatch(setEvents({ events, currents }));
      return { ...others };
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const generatePasswordToken = createAsyncThunk(
  'user/generate_password_token',
  async (userData, { rejectWithValue }) => {
    try {
      const res = await doSomethingApi.put(
        '/api/users/generate-password-token',
        userData,
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const resetPasswordWithToken = createAsyncThunk(
  'user/reset_with_token',
  async (userData, { rejectWithValue }) => {
    try {
      const res = await doSomethingApi.put(
        '/api/users/reset-password',
        userData,
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const addRemoveFriend = createAsyncThunk(
  'user/add_remove_friend',
  async (data, { rejectWithValue }) => {
    try {
      const res = await doSomethingApi.put(`/api/profiles/${data}/friends`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

export const getUser = createAsyncThunk(
  'user/get_user',
  async (data, { rejectWithValue }) => {
    try {
      const res = await doSomethingApi.get(`/api/users/?id=${data}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  },
);

// export const updateProfilePic = createAsyncThunk(
//   'user/profile_pic',
//   async (data, { rejectWithValue }) => {
//     try {
//       const res = await doSomethingApi.post('/api/users/profile-pic', data);
//       return res.data;
//     } catch (err) {
//       return rejectWithValue(err.response.data);
//     }
//   },
// );

// export const updateUser = createAsyncThunk(
//   'user/update_user',
//   async (data, { rejectWithValue, dispatch }) => {
//     try {
//       const res = await doSomethingApi.put(
//         `/api/profiles/${data?._id}/update`,
//         data,
//       );
//       return res.data;
//     } catch (err) {
//       return rejectWithValue(err.response.data);
//     }
//   },
// );

// export const userSearch = createAsyncThunk(
//   'user/search',
//   async (data, { rejectWithValue }) => {
//     try {
//       const res = await doSomethingApi.get(`/api/users/?search=${data}`);
//       return res.data;
//     } catch (err) {
//       return rejectWithValue(err.response.data);
//     }
//   },
// );

// export const processFriend = createAsyncThunk(
//   'user/add_remove_friend',
//   async (data, { rejectWithValue, dispatch }) => {
//     try {
//       const res = await doSomethingApi.put(`/api/users/${data}/friends`);
//       return res.data;
//     } catch (err) {
//       return rejectWithValue(err.response.data);
//     }
//   },
// );

export const userAdapter = createEntityAdapter();
const initialState = userAdapter.getInitialState({
  loading: false,
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  password: '',
  notify: 'sms',
  show: false,
  activeUser: null,
  allUsers: [],
  searchResults: [],
  userSuccess: null,
  userSuccessMessage: null,
  userErrors: null,
});

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setFirstName: (state, action) => {
      state.firstName = action.payload;
    },
    setLastName: (state, action) => {
      state.lastName = action.payload;
    },
    setPhone: (state, action) => {
      state.phone = action.payload;
    },
    setEmail: (state, action) => {
      state.email = action.payload;
    },
    setPassword: (state, action) => {
      state.password = action.payload;
    },
    setNotify: (state, action) => {
      state.notify = action.payload;
    },
    setShow: (state) => {
      state.show = !state.show;
    },
    setUserErrors: (state, action) => {
      state.userErrors = action.payload;
    },
    userSearch: (state, action) => {
      const queryWords = action.payload
        .toLowerCase()
        .split(' ')
        .filter(Boolean);
      state.searchResults = state.allUsers.filter((user) => {
        const userName = user.firstName.toLowerCase() ?? '';
        return queryWords.every((word) => userName.includes(word));
      });
    },
    updateActiveUser: (state, action) => {
      state.activeUser = action.payload;
    },
    clearForm: (state) => {
      state.firstName = '';
      state.lastName = '';
      state.phone = '';
      state.email = '';
      state.password = '';
      state.notify = 'sms';
    },
    clearSearchResults: (state) => {
      state.searchResults = [];
    },
    clearUserSuccess: (state) => {
      state.userSuccess = null;
      state.userSuccessMessage = null;
    },
    clearUserErrors: (state) => {
      state.userErrors = null;
    },
    logout: () => {
      localStorage.removeItem('token');
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(userRegistration.pending, (state) => {
        state.loading = true;
        state.userErrors = null;
      })
      .addCase(userRegistration.fulfilled, (state, action) => {
        state.loading = false;
        state.activeUser = action.payload.userProfile;
        state.userSuccess = 'auth';
        state.userSuccessMessage = action.payload.success;
        state.allUsers = action.payload.allUsers;
        state.email = '';
        state.password = '';
        state.userErrors = null;
      })
      .addCase(userRegistration.rejected, (state, action) => {
        state.loading = false;
        state.userErrors = action.payload;
      })
      .addCase(userAuth.pending, (state) => {
        state.loading = true;
        state.userErrors = null;
      })
      .addCase(userAuth.fulfilled, (state, action) => {
        state.loading = false;
        state.activeUser = action.payload.userProfile;
        state.userSuccess = 'auth';
        state.userSuccessMessage = action.payload.success;
        state.allUsers = action.payload.allUsers;
        state.email = '';
        state.password = '';
        state.userErrors = null;
      })
      .addCase(userAuth.rejected, (state, action) => {
        state.loading = false;
        state.userErrors = action.payload;
      })
      .addCase(generatePasswordToken.pending, (state) => {
        state.loading = true;
        state.userErrors = null;
      })
      .addCase(generatePasswordToken.fulfilled, (state, action) => {
        state.loading = false;
        state.userSuccess = 'password_token';
        state.userSuccessMessage = action.payload;
        state.email = '';
        state.userErrors = null;
      })
      .addCase(generatePasswordToken.rejected, (state, action) => {
        state.loading = false;
        state.userErrors = action.payload;
      })
      .addCase(resetPasswordWithToken.pending, (state) => {
        state.loading = true;
        state.userErrors = null;
      })
      .addCase(resetPasswordWithToken.fulfilled, (state, action) => {
        state.loading = false;
        state.userSuccess = 'reset_password';
        state.userSuccessMessage = action.payload;
        state.password = '';
        state.userErrors = null;
      })
      .addCase(resetPasswordWithToken.rejected, (state, action) => {
        state.loading = false;
        state.userErrors = action.payload;
      })
      .addCase(addRemoveFriend.pending, (state) => {
        state.loading = true;
        state.userErrors = null;
      })
      .addCase(addRemoveFriend.fulfilled, (state, action) => {
        state.loading = false;
        state.activeUser = action.payload.updated;
        state.allUsers = action.payload.allUsers;
        state.userSuccess = action.payload.success;
      })
      .addCase(addRemoveFriend.rejected, (state, action) => {
        state.loading = false;
        state.userErrors = action.payload;
      })
      .addCase(getUser.pending, (state) => {
        state.loading = true;
        state.userErrors = null;
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.loading = false;
        state.activeUser = action.payload;
        state.userErrors = null;
      })
      .addCase(getUser.rejected, (state, action) => {
        state.loading = false;
        state.userErrors = action.payload;
      })
      //   .addCase(updateProfilePic.pending, (state) => {
      //     state.loading = true;
      //     state.userErrors = null;
      //   })
      //   .addCase(updateProfilePic.fulfilled, (state, action) => {
      //     state.loading = false;
      //     state.activeUser = action.payload;
      //   })
      //   .addCase(updateProfilePic.rejected, (state, action) => {``
      //     state.loading = false;
      //     state.userErrors = action.payload;
      //   })
      //   .addCase(updateUser.pending, (state) => {
      //     state.loading = true;
      //     state.userErrors	 = null;
      //   })
      //   .addCase(updateUser.fulfilled, (state, action) => {
      //     state.loading = false;
      //     state.activeUser = action.payload.updated;
      //     state.success = action.payload.success;
      //     state.firstName = '';
      //     state.lastName = '';
      //     state.phone = '';
      //     state.email = '';
      //     state.password = '';
      //     state.notify = 'sms';
      //   })
      //   .addCase(updateUser.rejected, (state, action) => {
      //     state.loading = false;
      //     state.userErrors = action.payload;
      //   })
      //   .addCase(userSearch.pending, (state) => {
      //     state.loading = true;
      //     state.userErrors = null;
      //   })
      //   .addCase(userSearch.fulfilled, (state, action) => {
      //     state.loading = false;
      //     state.searchResults = action.payload;
      //   })
      //   .addCase(userSearch.rejected, (state, action) => {
      //     state.loading = false;
      //     state.userErrors = action.payload;
      //   })
      //   .addCase(processFriend.pending, (state) => {
      //     state.loading = true;
      //     state.userErrors = null;
      //   })
      //   .addCase(processFriend.fulfilled, (state, action) => {
      //     state.loading = false;
      //     state.success = action.payload.success;
      //     state.activeUser = action.payload.userData;
      //   })
      //   .addCase(processFriend.rejected, (state, action) => {
      //     state.loading = false;
      //     state.userErrors = action.payload;
      //   })
      .addCase(PURGE, () => {
        localStorage.removeItem('token');
        return initialState;
      });
  },
});

export const {
  setFirstName,
  setLastName,
  setPhone,
  setEmail,
  setPassword,
  setNotify,
  setShow,
  setUserErrors,
  userSearch,
  updateActiveUser,
  clearForm,
  clearSearchResults,
  clearUserSuccess,
  clearUserErrors,
  logout,
} = userSlice.actions;

export default userSlice.reducer;
