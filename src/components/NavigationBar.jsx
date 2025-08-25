import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import Image from "react-bootstrap/Image";
import MortMangoLogo from "../assets/mortmango.png";
import { useNavigate } from "react-router-dom";

function NavigationBar() {
  const navigate = useNavigate();
  return (
    <Navbar expand="lg" bg="warning" className="fixed-top">
      <Container>
        <Navbar.Brand href="/">
          <Image src={MortMangoLogo} width={55} />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="/">Beranda</Nav.Link>
            <Nav.Link onClick={() => navigate("/anggota")}>Anggota</Nav.Link>
            <NavDropdown title="Tentang" id="basic-nav-dropdown">
              <NavDropdown.Item onClick={() => navigate("/profil")}>Profil</NavDropdown.Item>
              <NavDropdown.Item onClick={() => navigate("/produk")}>Produk</NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="mailto:mortmango@gmail.com">Kontak</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;
