interface Props {
  name: string;
  email: string;
  active: boolean;
  role: string;
}

const UserItem = ({name, email, active, role}: Props) => {
  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body d-flex flex-column gap-2">

        <div className="d-flex justify-content-between align-items-center">
          <h5 className="m-0 fw-bold">{name}</h5>
          <span className={`badge ${active ? 'bg-success' : 'bg-secondary'}`}>
            {active ? 'Active' : 'Inactive'}
          </span>
        </div>

        <div className="d-flex flex-column text-muted small">
          <span><strong>Email:</strong> {email}</span>
          <span className="text-capitalize"><strong>Role:</strong> {role}</span>
        </div>

      </div>
    </div>
  );
};

export default UserItem;