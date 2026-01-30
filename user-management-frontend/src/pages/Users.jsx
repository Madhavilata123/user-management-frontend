import Navbar from "../components/Navbar";
import { useGetUsersQuery } from "../api/userApi";
import { Link } from "react-router-dom";

const Users = () => {
  const { data } = useGetUsersQuery();

  return (
    <>
      <Navbar />
      <div className="page">
        <h1>Users List</h1>

        {data?.map((user) => (
          <Link to={`/users/${user.id}`} key={user.id}>
            <div className="user-card">
              <h3>{user.name}</h3>
              <p>{user.email}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
};

export default Users;
