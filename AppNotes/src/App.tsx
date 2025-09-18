import "./App.css";
import AplicationTitle from "./components/AplicationTitle/ApplicactionTitle";
import SearchInput from "./components/Searchinput/SearchInput";
import Header from "./components/header/Header";
import styled from "styled-components";

// const AppWrapper = styled.div`
//   width: 500px;
// `;

function App() {
  return (
    <div>
      <div>
        <AplicationTitle />
      </div>
      <div>
        <SearchInput />
      </div>
      <Header />
    </div>
  );
}

export default App;
