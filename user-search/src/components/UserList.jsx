import UserItem from "./UserItem";

function UserList({ users }) {
  return (
    <div>
      {users.map((u) => (
        <UserItem key={u.id} user={u} />
      ))}
    </div>
  );
}

export default UserList;
