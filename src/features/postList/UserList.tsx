import { useSelector, useDispatch } from "react-redux";
import { toggleFavorite } from "./userSlice";
import { Card } from "antd";
import { HeartOutlined, HeartFilled } from "@ant-design/icons";
import type { RootState } from "../../store/store";

function UserList() {
  const users = useSelector((state: RootState) => state.users.users);
  const dispatch = useDispatch();

  return (
    <Card title="List Favorites User" style={{ width: 300 }}>
      {users.map((user) => (
        <div
          key={user.id}
          style={{
            borderBottom: "1px solid #ddd",
            padding: "10px 0",
          }}
        >
          <p>UserName: {user.name}</p>
          <p>
            Favorites:{" "}
            {user.favorite ? (
              <HeartFilled
                style={{ color: "red", cursor: "pointer" }}
                onClick={() => dispatch(toggleFavorite(user.id))}
              />
            ) : (
              <HeartOutlined
                style={{ cursor: "pointer" }}
                onClick={() => dispatch(toggleFavorite(user.id))}
              />
            )}
          </p>
        </div>
      ))}
    </Card>
  );
}

export default UserList;
