import { useState } from "react";
import "./App.css";
import Header from "./Component/Header/Header";
import Banner from "./Component/Banner/Banner";
import DisplayRow from "./Component/DisplyRow/DisplyRow";
import Footer from "./Component/Footer/Footer";
function App() {
  return (
    <>
      <Header />
      <Banner />
      <DisplayRow />
      <Footer />
    </>
  );
}
export default App;
