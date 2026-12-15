import { configureStore } from '@reduxjs/toolkit';
import {
  persistReducer,
  persistStore,
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // ✅ correct (localStorage)
import appReducer from './slices/appSlice';
import userReducer from './slices/userSlice';
import calendarReducer from './slices/calendarSlice';
import memoryReducer from './slices/memorySlice';

const resolvedStorage = storage?.default || storage;

const appPersistConfig = {
  key: 'app',
  storage: resolvedStorage,
  whitelist: ['theme'],
};

const userPersistConfig = {
  key: 'user',
  storage: resolvedStorage,
  whitelist: ['activeUser', 'allUsers'],
};

const calPersistConfig = {
  key: 'calendar',
  storage: resolvedStorage,
  whitelist: ['allEvents', 'currentEvents', 'daySelected', 'invitedGuests'],
};

const memoryPersistConfig = {
  key: 'memory',
  storage: resolvedStorage,
  whitelist: ['allMemories'],
};

export const store = configureStore({
  reducer: {
    app: persistReducer(appPersistConfig, appReducer),
    user: persistReducer(userPersistConfig, userReducer),
    calendar: persistReducer(calPersistConfig, calendarReducer),
    memory: persistReducer(memoryPersistConfig, memoryReducer),
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE],
        ignoredPaths: ['user.allUsers', 'app.deleteData'],
      },
      immutableCheck: {
        ignoredPaths: ['user.allUsers', 'app.deleteData'],
      },
    }),
});

export const persistor = persistStore(store);
