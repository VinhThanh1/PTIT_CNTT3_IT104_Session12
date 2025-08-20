import Cart from "./Cart";

export default function Main() {
  const carts = [];

  // Dùng vòng lặp for để push 16 Cart vào mảng
  for (let i = 0; i < 16; i++) {
    carts.push(<Cart key={i} />);
  }

  return (
    <main
      style={{
        flex: 1,
        background: "#ffebee",
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)", // 4 cột
        gap: "10px",
        padding: "10px",
      }}
    >
      {carts}
    </main>
  );
}
