import Header from "./Header";
import Navbar from "./Navbar";
import Menu from "./Menu";
import Main from "./Main";
import Article from "./Article";

export default function Bai7() {
  return (
    <div>
      <Header></Header>
      <Navbar></Navbar>
      <div style={{ display: "flex" }}>
      <Menu></Menu>
      <Main></Main>
      <Article></Article>
      </div>
    </div>
  )
}
