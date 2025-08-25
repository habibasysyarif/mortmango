import React from "react";
import MortMangoLogo from "../assets/mortmango.png";
import LogoKokid from "../assets/logo-kokid.png";
import LogoOsis from "../assets/logo-osis.png";
import { Container, Row, Col, Image, Button } from "react-bootstrap";
import NavigationBar from "../components/NavigationBar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  return (
    <div id="beranda">
      <NavigationBar />
      <main>
        <Container className="header d-flex flex-column justify-content-center align-items-center  h-100 w-100">
          <Row className="header-items">
            <Col md="5" className="header-logo-mobile text-center">
              <Image src={MortMangoLogo} />
            </Col>
            <Col md="4">
              <h1 className="text-warning">Mort Mango</h1>
              <p>Menjadi bagian dalam industri UMKM dessert dengan menghadirkan mango pancake yang berkualitas premium untuk memberikan kepuasan bagi setiap pelanggan yang menikmati mango pancake dari kami.</p>
              <Button variant="warning" className="me-2">
                <a href="mailto:mortmango@gmail.com" className="text-dark text-decoration-none">
                  Kontak
                </a>
              </Button>
              <Button variant="outline-warning" onClick={() => navigate("/anggota")}>
                Anggota
              </Button>
            </Col>
            <Col md="5" className="header-logo-desktop text-end">
              <Image src={MortMangoLogo} />
            </Col>
          </Row>
          <Row className="d-flex justify-content-center align-items-center bg-warning vw-100 p-4">
            <Col md="6" className="">
              <h2 className="mt-2">Profil</h2>
              <h2 className="secondary-h2 ">Perusahaan</h2>
            </Col>
            <Col md="3">
              <p className="fs-3 fw-bold">Mort Mango</p>
              <hr />
              <p>
                Mort Mango adalah sebuah perusahaan yang merupakan bagian dari <b>SMA Negeri 1 Kota Mungkid</b> dan dikelola oleh siswa di sekolah tersebut.
              </p>
              <Button variant="light">
                <a href="mailto:mortmango@gmail.com" className="text-dark text-decoration-none">
                  Kontak
                </a>
              </Button>
            </Col>
          </Row>
          <Row className="mt-5 mb-5 d-flex text-center justify-content-center align-items-center">
            <p>Part of</p>
            <Col>
              <Image src={LogoKokid} width={150} />
            </Col>
            <Col>
              <Image src={LogoOsis} width={220} />
            </Col>
          </Row>
          <Row className="d-flex justify-content-center align-items-center bg-warning vw-100 p-4">
            <Col md="6" className="">
              <h2 className="mt-2">Ayo</h2>
              <h2 className="secondary-h2 ">Berkolaborasi!</h2>
            </Col>
            <Col md="3">
              <p className="fs-3 fw-bold">Kirimkan Emailmu!</p>
              <hr />
              <p>Ayo berkolaborasi dengan mengundang kami ke event. Kamu juga bisa membuat proposal untuk sponsorship acaramu!</p>
              <Button variant="light">
                <a href="mailto:mortmango@gmail.com" className="text-dark text-decoration-none">
                  Kontak
                </a>
              </Button>
            </Col>
          </Row>
        </Container>
      </main>
      <Footer />
    </div>
  );
}

export default Home;
