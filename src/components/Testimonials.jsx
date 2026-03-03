function Testimonials({ text, name, rating }) {
  return (
    <div style={{
        background: "#ffffff",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.09)",
        width:"1000px",
        marginBottom: "30px",
        margin:"0 160px "
      }}
    >
      <p
        style={{
          fontSize: "20px",
          color: "#2c3e50",
          fontStyle: "italic",
          marginBottom: "5px",
        }}
      >
        {text}
      </p>

      <h3
        style={{
          fontSize: "18px",
          fontWeight: "600",
          marginBottom: "5px"
        }}
      >
        {name}
      </h3>

      <div
        style={{
          color: "#1f3a5f",
          fontSize: "18px"
        }}
      >
        {rating}
      </div>
    </div>
  );
}

export default Testimonials;
