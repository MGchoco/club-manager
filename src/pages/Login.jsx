import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { db } from "../firebase/firebase";

import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import "../styles/login.css";

function Login() {

  const navigate = useNavigate();

const [memberId, setMemberId] = useState("");
const [password, setPassword] = useState("");

  const handleLogin = async () => {

  if (!memberId || !password) {
    alert("IDとパスワードを入力してください");
    return;
  }

  const q = query(
    collection(db, "members"),
    where("memberId", "==", memberId),
    where("password", "==", password)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    alert("IDまたはパスワードが違います");
    return;
  }

  const loginUser = snapshot.docs[0].data();

localStorage.setItem(
  "loginUser",
  JSON.stringify(loginUser)
);

navigate("/home");
};

  return (
    <div className="login-container">
      <div className="login-card">

        <h1 className="login-title">Club Manager</h1>
        <p className="login-subtitle">部活動管理システム</p>

        <div className="input-group">
          <label>メンバーID</label>
          <input
            type="text"
            placeholder="M001"
            value={memberId}
onChange={(e)=>setMemberId(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>パスワード</label>
          <input
            type="password"
            placeholder="パスワード"
            value={password}
onChange={(e)=>setPassword(e.target.value)}
          />
        </div>

        <button
  type="button"
  onClick={handleLogin}
>
          ログイン
        </button>

      </div>
    </div>
  );
}

export default Login;