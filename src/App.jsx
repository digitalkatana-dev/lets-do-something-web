// import { useCallback, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { getLatestNotification } from './redux/slices/notificationSlice';
// import { socket } from './util/socket';
// import './App.scss';
// import ProtectedRoute from './components/ProtectedRoute';
// import MainLayout from './layouts/MainLayout';
// import CreateProfile from './features/CreateProfile';
// import Main from './features/Main';
// import Profile from './features/Profile';
// import EventModal from './components/EventModal';
// import DeleteDialog from './components/DeleteDialog';
// import NotificationPopup from './components/NotificationPopup';
// import 'slick-carousel/slick/slick.css';
// import 'slick-carousel/slick/slick-theme.css';

// function App() {
//   const { deleteOpen } = useSelector((state) => state.app);
//   const { activeUser } = useSelector((state) => state.user);
//   const dispatch = useDispatch();
//   let refreshInterval;

//   const handleRsvp = useCallback(() => {
//     dispatch(getLatestNotification());
//   }, [dispatch]);

//   socket.on('rsvp received', () => handleRsvp());

//   const handleRefresh = useCallback(() => {
//     if (activeUser !== null) {
//       socket.emit('refresh', activeUser._id);
//       refreshInterval = setInterval(() => {
//         socket.emit('refresh', activeUser._id);
//       }, 45000);
//     }
//   }, [activeUser, refreshInterval]);

//   useEffect(() => {
//     handleRefresh();
//     return () => {
//       // Clear interval on unmount or dependency change
//       if (refreshInterval) {
//         clearInterval(refreshInterval);
//         refreshInterval = null; // Reset the setupInterval variable
//       }
//     };
//   }, [handleRefresh]);

//   return (
//     <div className='App'>
//       <Router>
//         <Routes>
//           <Route path='/' element={<MainLayout children={<Main />} />} />
//           <Route
//             path='/create-profile'
//             element={
//               <ProtectedRoute
//                 element={<MainLayout children={<CreateProfile />} />}
//               />
//             }
//           />
//           <Route
//             path='/reset-password/:id'
//             element={<MainLayout children={<Main />} />}
//           />
//           <Route
//             path='/profile'
//             element={
//               <ProtectedRoute element={<MainLayout children={<Profile />} />} />
//             }
//           />
//         </Routes>
//       </Router>
//       <EventModal />
//       <DeleteDialog open={deleteOpen} />
//       {/* <NotificationPopup /> */}
//     </div>
//   );
// }

// export default App;
import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { openDelete, setDeleteData } from './redux/slices/appSlice';
import { clearCalendarSuccess } from './redux/slices/calendarSlice';
import { getMemories } from './redux/slices/memorySlice';
import PrimaryLayout from './layouts/PrimaryLayout';
import Home from './views/Home';
import SelectedDate from './views/SelectedDate';
import Profile from './views/Profile';
import DeleteDialog from './components/DeleteDialog';
import './App.scss';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const MEMORY_REFRESH_MS = 45 * 60 * 1000;

function App() {
  const { theme, deleteOpen } = useSelector((state) => state.app);
  const { calendarSuccess } = useSelector((state) => state.calendar);
  const dispatch = useDispatch();
  const lastFetchRef = useRef(0);

  useEffect(() => {
    if (!calendarSuccess) return;

    if (calendarSuccess === 'Event deleted successfully!') {
      dispatch(openDelete(false));
      dispatch(setDeleteData(null));
    }

    dispatch(clearCalendarSuccess());
  }, [calendarSuccess, dispatch]);

  useEffect(() => {
    const refresh = () => {
      if (document.hidden) return;
      lastFetchRef.current = Date.now();
      dispatch(getMemories());
    };

    // On return to tab, refresh only if the data is at least 45 min old
    const handleVisibility = () => {
      if (
        !document.hidden &&
        Date.now() - lastFetchRef.current >= MEMORY_REFRESH_MS
      ) {
        refresh();
      }
    };

    refresh();
    const id = setInterval(refresh, MEMORY_REFRESH_MS);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [dispatch]);

  return (
    <div className='app' data-theme={theme}>
      <Router>
        <Routes>
          <Route path='/' element={<PrimaryLayout children={<Home />} />} />
          <Route
            path='/selected-day'
            element={<PrimaryLayout children={<SelectedDate />} />}
          />
          <Route
            path='/profile'
            element={<PrimaryLayout children={<Profile />} />}
          />
        </Routes>
      </Router>
      <DeleteDialog open={deleteOpen} />
    </div>
  );
}

export default App;
