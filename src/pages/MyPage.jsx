import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { db } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";
import "../styles/myPage.css";

function MyPage() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  useEffect(() => {
  loadUser();
}, []);

const loadUser = async () => {

  const loginUser = JSON.parse(
    localStorage.getItem("loginUser")
  );

  if (!loginUser) {
    navigate("/");
    return;
  }

  const q = query(
    collection(db, "members"),
    where("memberId", "==", loginUser.memberId)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    alert("ユーザー情報が見つかりません");
    navigate("/");
    return;
  }

  const userData = snapshot.docs[0].data();

  setUser(userData);

};

  const logout = () => {
    localStorage.removeItem("loginUser");
    navigate("/");
  };

  if (!user) return null;

  return (
    <div className="mypage">

      <h1>マイページ</h1>

      <div className="profile-card">

        <div className="profile-icon">
          
        </div>

        <h2>{user.name}</h2>

        <p>{user.memberId}</p>

      </div>

      <div className="info-card">

        <div className="row">
          <span>氏名</span>
          <span>{user.name}</span>
        </div>

        <div className="row">
          <span>ふりがな</span>
          <span>{user.kana}</span>
        </div>

        <div className="row">
          <span>生年月日</span>
          <span>{user.birthday}</span>
        </div>

        <div className="row">
          <span>学年</span>
          <span>{user.grade}</span>
        </div>

        <div className="row">
          <span>級</span>
          <span>{user.rank}</span>
        </div>

        <div className="row">
          <span>メール</span>
          <span>{user.email}</span>
        </div>

      </div>


    </div>
  );
}

export default MyPage;