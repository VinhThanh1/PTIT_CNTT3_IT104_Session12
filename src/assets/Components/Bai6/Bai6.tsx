import Footer from "./Footer";
import Header from "./Header";
import Main from "./Main";
import Menu from "./Menu";


export default function Bai6() {
  return (
   <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <Header></Header>

      <div style={{ display: "flex", flex: 1 }}>
        <Menu></Menu>
        <Main></Main>
      </div>

      <Footer></Footer>
    </div>
  )
}



