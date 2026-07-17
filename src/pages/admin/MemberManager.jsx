import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

import { db } from "../../firebase/firebase";
import { useState, useEffect } from "react";
import "../../styles/memberManager.css";

function MemberManager() {

  const [members, setMembers] = useState([]);

const [member, setMember] = useState({
  name: "",
  kana: "",
  birthday: "",
  grade: "",
  email: "",
  password: "",
  role: "member",
  rank: "無級",
});

const [editingId, setEditingId] = useState(null);

useEffect(() => {
  loadMembers();
}, []);

const loadMembers = async () => {
  const querySnapshot = await getDocs(collection(db, "members"));

  const list = querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  setMembers(list);
};

  const handleChange = (e) => {
    setMember({
      ...member,
      [e.target.name]: e.target.value,
    });
  };

  const generateMemberId = (role) => {
  const prefix = role === "admin" ? "T" : "M";

  const count = members.filter(
    (member) => member.role === role
  ).length + 1;

  return `${prefix}${String(count).padStart(3, "0")}`;
};

const handleDelete = async (id) => {
  if (!window.confirm("このメンバーを削除しますか？")) {
    return;
  }

  try {
    await deleteDoc(doc(db, "members", id));

    await loadMembers();

    alert("削除しました！");
  } catch (error) {
    console.error(error);
    alert("削除に失敗しました。");
  }
};


  const handleSubmit = async (e) => {
  e.preventDefault();

  if (
    !member.name ||
    !member.kana ||
    !member.birthday ||
    !member.grade ||
    !member.email ||
    !member.password
  ) {
    alert("すべて入力してください。");
    return;
  }

if (editingId) {
  try {
    const updateData = {
  name: member.name,
  kana: member.kana,
  birthday: member.birthday,
  grade: member.grade,
  email: member.email,
  password: member.password,
  role: member.role,
  rank: member.rank,
};

await updateDoc(
  doc(db, "members", editingId),
  updateData
);

    await loadMembers();

    alert("更新しました！");

    setEditingId(null);

    setMember({
      name: "",
      kana: "",
      birthday: "",
      grade: "",
      email: "",
      password: "",
      role: "member",
      rank: "無級",
    });

    return;
  } catch (error) {
    console.error(error);
    alert("更新に失敗しました。");
    return;
  }
}

  const newMember = {
    ...member,
    memberId: generateMemberId(member.role),
  };

  await addDoc(collection(db, "members"), newMember);

await loadMembers();

alert(`${newMember.memberId} を登録しました！`);

  setMember({
    name: "",
    kana: "",
    birthday: "",
    grade: "",
    email: "",
    password: "",
    role: "member",
    rank: "無級",
  });
};

  return (
    <div className="member-container">

      <h1>メンバー管理</h1>

      <form
        className="member-form"
        onSubmit={handleSubmit}
      >

        <label>氏名</label>

        <input
          type="text"
          name="name"
          value={member.name}
          onChange={handleChange}
          placeholder="山田 太郎"
        />

        <label>ふりがな</label>

        <input
          type="text"
          name="kana"
          value={member.kana}
          onChange={handleChange}
          placeholder="やまだ たろう"
        />

        <label>生年月日</label>

        <input
          type="date"
          name="birthday"
          value={member.birthday}
          onChange={handleChange}
        />

        <label>学年</label>

        <input
          name="grade"
          value={member.grade}
          onChange={handleChange}
          placeholder="小 1年"
        />

        <label>級</label>

<select
  name="rank"
  value={member.rank}
  onChange={handleChange}
>
  <option value="無級">無級</option>
  <option value="10級">10級</option>
  <option value="9級">9級</option>
  <option value="8級">8級</option>
  <option value="7級">7級</option>
  <option value="6級">6級</option>
  <option value="5級">5級</option>
  <option value="4級">4級</option>
  <option value="3級">3級</option>
  <option value="2級">2級</option>
  <option value="1級">1級</option>
  <option value="初段">初段</option>
  <option value="二段">二段</option>
  <option value="三段">三段</option>
</select>

        <label>メールアドレス</label>

        <input
          type="email"
          name="email"
          value={member.email}
          onChange={handleChange}
          placeholder="sample@example.com"
        />

        <label>パスワード</label>

        <input
          type="password"
          name="password"
          value={member.password}
          onChange={handleChange}
          placeholder="パスワード"
        />

        <label>権限</label>

        <div className="radio-group">

          <label>
            <input
              type="radio"
              name="role"
              value="member"
              checked={member.role === "member"}
              onChange={handleChange}
            />
            一般
          </label>

          <label>
            <input
              type="radio"
              name="role"
              value="admin"
              checked={member.role === "admin"}
              onChange={handleChange}
            />
            管理者
          </label>

        </div>

        <button type="submit">
  {editingId ? "更新" : "登録"}
</button>

      </form>

     <div className="member-list">

  <h2>登録済みメンバー</h2>

  {members.length === 0 ? (
    <p>まだ登録されていません。</p>
  ) : (
    <table className="member-table">

      <thead>
        <tr>
          <th>ID</th>
          <th>氏名</th>
          <th>学年</th>
          <th>権限</th>
          <th>操作</th>
        </tr>
      </thead>

      <tbody>

        {members.map((m) => (

          <tr key={m.id}>

            <td>{m.memberId}</td>

            <td>{m.name}</td>

            <td>{m.grade}</td>

            <td>
              {m.role === "admin"
                ? "管理者"
                : "一般"}
            </td>

            <td>

              <button
  type="button"
  className="edit-btn"
  onClick={() => {
  setMember({
    name: m.name,
    kana: m.kana,
    birthday: m.birthday,
    grade: m.grade,
    email: m.email,
    password: m.password,
    role: m.role,
    rank: m.rank || "無級",
  });

  setEditingId(m.id);
}}
>
  編集
</button>

              <button
  type="button"
  className="delete-btn"
  onClick={() => handleDelete(m.id)}
>
  削除
</button>

            </td>

          </tr>

        ))}

      </tbody>

    </table>
  )}

</div>

    </div>
  );
}

export default MemberManager;