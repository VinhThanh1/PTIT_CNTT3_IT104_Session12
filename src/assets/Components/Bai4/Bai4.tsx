

type ColorBoxProps = {
  color: string;
};

function ColorBox({ color }: ColorBoxProps) {
  return (
    <div style={{ textAlign: "center", margin: "10px" }}>
      <div
        style={{
          width: "200px",
          height: "200px",
          backgroundColor: color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontWeight: "bold",
          margin: "0 auto",
        }}
      >
        Box
      </div>
      <p
        style={{
          marginTop: "8px",
          border: "1px solid gray",
          display: "inline-block",
          padding: "2px 8px",
        }}
      >
        {color}
      </p>
    </div>
  );
}

export default function Bai4() {
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <ColorBox color="red" />
      <ColorBox color="blue" />
      <ColorBox color="green" />
    </div>
  );
}
