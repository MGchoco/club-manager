import "../styles/home.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import {
  collection,
  getDocs,
} from "firebase/firestore";

import { db } from "../firebase/firebase";

function Home() {

  const [notices, setNotices] = useState([]);

  const navigate = useNavigate();

  const [loginUser, setLoginUser] = useState(null);

  useEffect(() => {
  loadNotices();
}, []);

const loadNotices = async () => {

  const snapshot = await getDocs(
    collection(db, "notices")
  );

  const list = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  setNotices(list);

};

useEffect(() => {
  const user = JSON.parse(localStorage.getItem("loginUser"));

  if (!user) {
    navigate("/");
    return;
  }

  setLoginUser(user);
}, [navigate]);

  return (
  <div className="home">

    <div className="header">
  <h1>Club Manager</h1>

  <button
    className="logout-button"
    onClick={() => {
      localStorage.removeItem("loginUser");
      navigate("/");
    }}
  >
    ログアウト
  </button>
</div>

    <div className="welcome-card">
      <h2>ようこそ {loginUser?.name} さん</h2>
      <p>今日も頑張りましょう！</p>
    </div>

    {loginUser?.role === "admin" && (
      <button
        className="admin-button"
        onClick={() => navigate("/admin")}
      >
        ⚙ 管理画面
      </button>
    )}

    <div className="card">
      <h3>予定</h3>
      <p className="schedule">
        7/20　部活動　18:00～20:00
      </p>
    </div>

    <div className="card">

  <h3>お知らせ</h3>

  {notices.length === 0 ? (

    <p>お知らせはありません。</p>

  ) : (

    notices.map((notice) => (

      <div
        key={notice.id}
        className="notice-item"
      >
        <h4>{notice.title}</h4>

        <p>{notice.content}</p>
      </div>

    ))

  )}

</div>

    <div className="card">
      <h3>新着動画</h3>

      <div className="video-item">
        基本的な動きの動画
      </div>

      <div className="video-item">
        フォームの確認動画
      </div>
    </div>

    <Navbar />
  </div>
);
}

export default Home;