import Body from "./Body";
import Header from "./Header";


export default function Bai8() {
   return (
    <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }}>
        <thead>
        <Header></Header>
      </thead>
      <tbody>
       <Body></Body>
      </tbody>
    </table>
  )
}
