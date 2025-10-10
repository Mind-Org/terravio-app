import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import styled from "styled-components";
import { media } from "../styles/MediaQueries";
import { useState } from "react";
import { APP_VERSION } from "../utils/constants";

const StyledAppLayout = styled.div`
  display: grid;
  height: 100vh;
  grid-template-columns: auto 1fr;
  grid-template-rows: auto 1fr;

  @media (max-width: ${media.md}) {
    grid-template-columns: 1fr;
  }
`;

const Main = styled.main`
  background-color: var(--color-blue-100);
  padding: 2rem 2.8rem 3.4rem;
  overflow: scroll;
  overflow-x: hidden;
  border: solid 2px var(--color-blue-900);
  border-right: none;
  border-bottom: none;

  margin-left: 1rem;
  border-top-left-radius: 10px;

  @media (max-width: ${media.md}) {
    margin-left: 0;
  }
`;

const Container = styled.div`
  /* max-width: 150rem; */
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
`;

const ContentWrapper = styled.div`
  flex-grow: 1;
`;
const ContentInner = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Footer = styled.footer`
  background-color: var(--color-blue-100);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0.5rem;
  height: 40px;
  font-size: 0.95rem;
  color: var(--color-blue-900);
  border-top: 1px solid var(--color-grey-200);
`;
function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleCloseSidebar = (e) => {
    if (sidebarOpen) setSidebarOpen(false);
  };

  const copyrightYear = new Date().getFullYear();

  return (
    <StyledAppLayout $sidebarOpen={sidebarOpen} onClick={handleCloseSidebar}>
      <Header />
      <Sidebar $isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <Main>
        <Container>
          <ContentWrapper>
            <ContentInner>
              <Outlet />
            </ContentInner>
          </ContentWrapper>
          <Footer>
            © {copyrightYear} Terravio Web App. Version {APP_VERSION}
          </Footer>
        </Container>
      </Main>
    </StyledAppLayout>
  );
}

export default AppLayout;
