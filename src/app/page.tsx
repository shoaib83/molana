 export default function Home() {
  const apps = [
    { id: 1, name: "Shoaib Chat", rating: 4.5, img: "https://picsum.photos/100/100?1" },
    { id: 2, name: "Shoaib Music", rating: 4.0, img: "https://picsum.photos/100/100?2" },
    { id: 3, name: "Shoaib Video", rating: 5.0, img: "https://picsum.photos/100/100?3" },
    { id: 4, name: "Shoaib Store", rating: 3.5, img: "https://picsum.photos/100/100?4" },
  ];

  return (
    <div style={{ fontFamily: "sans-serif", background: "#f2f2f2", minHeight: "100vh", padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#333" }}>Shoaib Play Store</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px,1fr))", gap: "20px" }}>
        {apps.map(app => (
          <div key={app.id} style={{ background: "#fff", borderRadius: "10px", padding: "15px", textAlign: "center", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" }}>
            <img src={app.img} alt={app.name} style={{ width: "80px", height: "80px", borderRadius: "15px", marginBottom: "10px" }} />
            <h3 style={{ margin: "10px 0", color: "#555" }}>{app.name}</h3>
            <p style={{ margin: "5px 0", color: "#777" }}>Rating: {app.rating} ⭐</p>
            <button style={{ padding: "10px 20px", background: "#0b79d0", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}>Install</button>
          </div>
        ))}
      </div>
    </div>
  );
}
