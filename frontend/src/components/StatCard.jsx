function StatCard({ title, value }) {
  return (
    <div style={{
      background: "#111",
      padding: "20px",
      borderRadius: "10px",
      minWidth: "180px"
    }}>

      <p style={{
        color: "#aaa",
        fontSize: "14px"
      }}>
        {title}
      </p>

      <h2 style={{
        marginTop: "8px"
      }}>
        {value}
      </h2>

    </div>
  );
}

export default StatCard;
