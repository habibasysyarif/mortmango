import React from "react";
import { Container, Row, Col, Image } from "react-bootstrap";
import NavigationBar from "../components/NavigationBar";
import Footer from "../components/Footer";
import MangoPancake from "../assets/mango-pancake.jpeg";

function Produk() {
  return (
    <div id="produk">
      <NavigationBar />
      <main className="p-5">
        <Container>
          <Row className="text-center">
            <Col>
              <h1 className="text-light">Produk</h1>
            </Col>
          </Row>
          <Row className="mt-5 mb-5 d-flex justify-content-center align-items-center">
            <Col md="6" className="text-center">
              <Image src={MangoPancake} className="rounded-circle border border-dark" />
            </Col>
            <Col md="6">
              <h3>Mango Pancake</h3>
              <p>Mango Pancake adalah makanan hidangan penutup (dessert) yang terbuat dari krep kuning tipis yang diisi dengan whip cream dan buah mangga manis.</p>
              <p>
                Alasan kami memilih produk ini adalah karena mango pancake memiliki kombinasi rasa yang unik antara kesegaran buah mangga dan kelembutan pancake. Serta bahan-bahan dari produk ini mudah didapat dengan biaya yang terjangkau.
              </p>
            </Col>
          </Row>
        </Container>
      </main>
      <Footer />
    </div>
  );
}

export default Produk;
