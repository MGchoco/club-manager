import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
} from "firebase/firestore";

import { db } from "../firebase/firebase";
import "../styles/members.css";

function Members() {

  const [members, setMembers] = useState([]);

  useEffect(() => {
    loadMembers();
  }, []);

  const loadMembers = async () => {

    const snapshot = await getDocs(
      collection(db, "members")
    );

    const list = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setMembers(list);

  };

  return (

    <div className="members">

      <h1>メンバー一覧</h1>

      {members.map((member) => (

        <div
          className="member-card"
          key={member.id}
        >

          <h2>
            {member.name}
          </h2>

          <p>ID：{member.memberId}</p>

          <p>学年：{member.grade}</p>

          <p>級：{member.rank}</p>

          <p>
            {member.role === "admin"
              ? "先生"
              : "生徒"}
          </p>

        </div>

      ))}

      <button
        className="back-btn"
        onClick={() => navigate("/home")}
      >
        ← ホームへ戻る
      </button>

    </div>
    

  );
}

export default Members;