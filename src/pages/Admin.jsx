import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/admin.css";

function Admin() {
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("loginUser"));

    if (!user) {
      navigate("/");
      return;
    }

    if (user.role !== "admin") {
      alert("管理者のみ利用できます。");
      navigate("/home");
      return;
    }
  }, [navigate]);

  const menus = [
    {
      title: "メンバー管理",
      description: "メンバーの登録・編集・削除",
      path: "/admin/member",
    },
    {
      title: "お知らせ管理",
      description: "ホーム画面のお知らせを管理",
      path: "/admin/notice",
    },
    {
      title: "動画管理",
      description: "練習動画を追加・削除",
      path: "/admin/video",
    },
    {
      title: "出席管理",
      description: "出席状況を確認・編集",
      path: "/admin/attendance",
    },
  ];

  return (
    <div className="admin">

      <header className="admin-header">
        <h1>管理者画面</h1>

        <button
          className="logout-btn"
          onClick={() => {
            localStorage.removeItem("loginUser");
            navigate("/");
          }}
        >
          ログアウト
        </button>
      </header>

      <div className="admin-title">
        <h2>管理メニュー</h2>
        <p>管理したい機能を選択してください。</p>
      </div>

      <div className="menu-list">

        {menus.map((menu) => (
          <div
            key={menu.path}
            className="menu-card"
            onClick={() => navigate(menu.path)}
          >
            <h3>{menu.title}</h3>
            <p>{menu.description}</p>
          </div>
        ))}

      </div>

      <button
        className="back-btn"
        onClick={() => navigate("/home")}
      >
        ← ホームへ戻る
      </button>

    </div>
  );
}

export default Admin;