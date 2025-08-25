import React from "react";
import LogoKokid from "../assets/logo-kokid.png";
import { Container, Row, Col, Image } from "react-bootstrap";

function Footer() {
  return (
    <footer className="p-5">
      <Container>
        <Row className=" pt-5 d-flex justify-content-center align-items-center">
          <Col md="3">
            <Image src={LogoKokid} width={125} />
            <p>Perusahaan Mort Mango didirikan dibawah nama</p>
            <p className="fw-bold">SMA Negeri 1 Kota Mungkid</p>
          </Col>
          <Col md="3">
            <p className="fw-bold">Info Kontak</p>
            <p>mortmango@gmail.com</p>
            <p>+62 857 2719 9075</p>
          </Col>
          <Col md="3">
            <p className="fw-bold">Lokasi</p>
            <p>SMA Negeri 1 Kota Mungkid, Jl. Letnan Tukiyat, Pandeyan 1, Deyangan, Kecamatan Mertoyudan, Kabupaten Magelang.</p>
          </Col>
          <Col md="3">
            <p className="fw-bold">Temukan kami</p>
            <p>
              <a href="https://www.instagram.com/mortmango_id" className="me-3 btn btn-dark text-decoration-none">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="https://tiktok.com/@mortma.id" className="me-3 btn btn-dark text-decoration-none">
                <i className="bi bi-tiktok"></i>
              </a>
              <a href="mailto:mortmango@gmail.com" className="me-3 btn btn-dark text-decoration-none">
                <i className="bi bi-envelope"></i>
              </a>
            </p>
          </Col>
        </Row>
        <Row className="text-center">
          <Col>
            <hr />
            <p>© All rights reserved. | 2024</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
