function UserItem({ user }) {
  return (
    <p>
      {user.name} - {user.age} yrs
    </p>
  );
}

export default UserItem;
