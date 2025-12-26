export default function DistrictCard({ name, onClick }) {
  return (
    <button className="district-card" onClick={onClick}>
      <span className="district-name">{name}</span>
    </button>
  );
}
