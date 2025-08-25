import React from "react";
import Footer from "../components/Footer";
import NavigationBar from "../components/NavigationBar";
import { Container, Row, Col } from "react-bootstrap";

function Anggota() {
  return (
    <div id="anggota">
      <NavigationBar />
      <main className="mb-5">
        <Container>
          <Row className="d-flex text-center justify-content-center">
            <Col>
              <h1 className="text-light">Anggota</h1>
              <p className="fw-bold">(2024)</p>
            </Col>
          </Row>
          <Row className="mt-5 d-flex justify-content-center align-items-center">
            <Col md="4" className="text-center mt-3">
              <div className="member">
                <p className="fw-bold">M. Habiburohman A.S.</p>
                <p>Direktur</p>
              </div>
            </Col>
            <Col md="4" className="text-center mt-3">
              <div className="member">
                <p className="fw-bold">Chika Amalia Ramadhani</p>
                <p>Manager Produksi</p>
              </div>
            </Col>
            <Col md="4" className="text-center mt-3">
              <div className="member">
                <p className="fw-bold">Much Ichsan Lathif</p>
                <p>Manager Pemasaran</p>
              </div>
            </Col>
          </Row>
          <Row className="mt-3 d-flex justify-content-center align-items-center">
            <Col md="4" className="text-center mt-3">
              <div className="member">
                <p className="fw-bold">Shakila Aisha Nuha</p>
                <p>Keuangan</p>
              </div>
            </Col>
            <Col md="4" className="text-center mt-3">
              <div className="member">
                <p className="fw-bold">Quaneishakila S. Taufik</p>
                <p>Personalia</p>
              </div>
            </Col>
            <Col md="4" className="text-center mt-3">
              <div className="member">
                <p className="fw-bold">Alika Putri Fadhila</p>
                <p>Public Relation</p>
              </div>
            </Col>
          </Row>
        </Container>
      </main>
      <Footer />
    </div>
  );
}

export default Anggota;
