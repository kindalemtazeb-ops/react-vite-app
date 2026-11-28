import UsersList from '../components/UsersList';

function UsersPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-white mb-4">
        Users Directory (API)
      </h1>
      <UsersList />
    </div>
  );
}

export default UsersPage;