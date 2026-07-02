import "./JobRoleInput.css";

function JobRoleInput() {
  return (
    <div className="job-role">
      <label>Target Job Role</label>

      <input
        type="text"
        placeholder="Example : Frontend Developer"
      />
    </div>
  );
}

export default JobRoleInput;