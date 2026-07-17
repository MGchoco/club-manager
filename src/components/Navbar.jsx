import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        width: "100%",
        background: "#1976d2",
        display: "flex",
        justifyContent: "space-around",
        padding: "30px 0",
      }}
    >
      <Link
        to="/home"
        style={{ color: "white", textDecoration: "none" }}
      >
        
        ホーム
        <br />
      </Link>

      <Link
        to="/calendar"
        style={{ color: "white", textDecoration: "none" }}
      >
        
        カレンダー
        <br />
      </Link>

      <Link
        to="/video"
        style={{ color: "white", textDecoration: "none" }}
      >
        
        動画
        <br />
      </Link>

      <Link
        to="/members"
        style={{ color: "white", textDecoration: "none" }}
      >
        
        メンバー
        <br />
      </Link>

      <Link
        to="/mypage"
        style={{ color: "white", textDecoration: "none" }}
      >
        
        マイページ
        <br />
      </Link>
    </div>
  );
}

export default Navbar;