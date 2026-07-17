import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../../firebase/firebase";
import "../../styles/noticeManager.css";

function NoticeManager() {
  const [notices, setNotices] = useState([]);

  const [notice, setNotice] = useState({
    title: "",
    content: "",
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadNotices();
  }, []);

  const loadNotices = async () => {
    const snapshot = await getDocs(collection(db, "notices"));

    const list = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setNotices(list);
  };

  const handleChange = (e) => {
    setNotice({
      ...notice,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!notice.title || !notice.content) {
      alert("タイトルと内容を入力してください。");
      return;
    }

    try {
      if (editingId) {
        await updateDoc(doc(db, "notices", editingId), {
          title: notice.title,
          content: notice.content,
          updatedAt: serverTimestamp(),
        });

        alert("更新しました！");
      } else {
        await addDoc(collection(db, "notices"), {
          title: notice.title,
          content: notice.content,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        alert("登録しました！");
      }

      await loadNotices();

      setEditingId(null);

      setNotice({
        title: "",
        content: "",
      });

    } catch (error) {
      console.error(error);
      alert("保存に失敗しました。");
    }
  };

  const handleEdit = (n) => {
    setNotice({
      title: n.title,
      content: n.content,
    });

    setEditingId(n.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("削除しますか？")) return;

    try {
      await deleteDoc(doc(db, "notices", id));

      await loadNotices();

      alert("削除しました！");
    } catch (error) {
      console.error(error);
      alert("削除に失敗しました。");
    }
  };

  return (
    <div className="notice-container">

      <h1>お知らせ管理</h1>

      <form
        className="notice-form"
        onSubmit={handleSubmit}
      >

        <label>タイトル</label>

        <input
          type="text"
          name="title"
          value={notice.title}
          onChange={handleChange}
          placeholder="タイトルを入力"
        />

        <label>内容</label>

        <textarea
          name="content"
          value={notice.content}
          onChange={handleChange}
          placeholder="内容を入力"
        />

        <button type="submit">
          {editingId ? "更新" : "登録"}
        </button>

      </form>

      <div className="notice-list">

        {notices.length === 0 ? (
          <p>まだお知らせはありません。</p>
        ) : (
          notices.map((n) => (
            <div
              className="notice-card"
              key={n.id}
            >

              <h3>{n.title}</h3>

              <p>{n.content}</p>

              <div className="notice-buttons">

                <button
                  type="button"
                  className="edit-btn"
                  onClick={() => handleEdit(n)}
                >
                  編集
                </button>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => handleDelete(n.id)}
                >
                  削除
                </button>

              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default NoticeManager;