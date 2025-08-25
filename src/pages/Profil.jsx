import React from "react";
import NavigationBar from "../components/NavigationBar";
import Footer from "../components/Footer";
import { Container, Row, Col } from "react-bootstrap";

function Profil() {
  return (
    <div id="profil">
      <NavigationBar />
      <main className="p-5">
        <Container>
          <Row className="text-center">
            <Col>
              <h1 className="text-light">Profil</h1>
            </Col>
          </Row>
          <Row className="mt-5 d-flex justify-content-center align-items-center">
            <Col md="5">
              <p>
                Mort Mango adalah sebuah perusahaan yang dikelola oleh siswa-siswi dari{" "}
                <a href="https://id.wikipedia.org/wiki/SMA_Negeri_1_Kota_Mungkid" target="_blank" rel="noreferrer noopener" className="text-dark fw-bold">
                  SMA Negeri 1 Kota Mungkid
                </a>
                . Latar belakang terbentuknya perusahaan ini bermula dari tugas mata pelajaran Prakarya dan Kewirausahaan untuk membuat produk dari bahan nabati.
              </p>
            </Col>
            <Col md="5">
              <p>
                Perusahaan ini dikelola oleh Muhammad Habiburohman Asy Syarif sebagai Direktur, Much Ichsan Lathif sebagai Manager Pemasaran, Quaneishakila Sadiyabida Taufik sebagai Personalia, Shakila Aisha Nuha sebagai Manager Keuangan,
                Chika Amalia Ramadhani sebagai Manager Produksi, dan Alika Putri Fadhila sebagai Public Relation.
              </p>
            </Col>
          </Row>
        </Container>
      </main>
      <Footer />
    </div>
  );
}

export default Profil;
