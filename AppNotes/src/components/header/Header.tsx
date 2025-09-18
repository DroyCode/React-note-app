import HeaderActionButton from "../headerActionButton/HeaderActionButton";
import HeaderTitle from "../headerTitle/HeaderTitle";
import styled from "styled-components";

const HeaderWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Header = () => {
  return (
    <HeaderWrapper>
      <HeaderTitle />
      <HeaderActionButton />
    </HeaderWrapper>
  );
};

export default Header;
