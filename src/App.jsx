import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Home from "./pages/Home";
import Calendar from "./pages/Calendar";
import Video from "./pages/Video";
import Members from "./pages/Members";
import MyPage from "./pages/MyPage";
import Admin from "./pages/Admin";

import MemberManager from "./pages/admin/MemberManager";
import CalendarManager from "./pages/admin/CalendarManager";
import NoticeManager from "./pages/admin/NoticeManager";
import VideoManager from "./pages/admin/VideoManager";

function App() {
  return (
    <Routes>
  <Route path="/" element={<Login />} />
  <Route path="/home" element={<Home />} />

  <Route path="/calendar" element={<Calendar />} />
  <Route path="/video" element={<Video />} />
  <Route path="/members" element={<Members />} />
  <Route path="/mypage" element={<MyPage />} />

  <Route path="/admin" element={<Admin />} />

  <Route path="/admin/member" element={<MemberManager />} />
  <Route path="/admin/calendar" element={<CalendarManager />} />
  <Route path="/admin/notice" element={<NoticeManager />} />
  <Route path="/admin/video" element={<VideoManager />} />
</Routes>
    
  );
}

export default App;