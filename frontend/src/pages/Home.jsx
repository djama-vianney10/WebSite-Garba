// frontend/src/pages/Home.js
import React, { useState, useEffect } from 'react';
import { Container, Navbar, Nav, Row, Col, Card, Button, Form } from 'react-bootstrap';
import { FaStar, FaWhatsapp, FaSearch } from 'react-icons/fa';
import { getProducts } from '../services/api';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await getProducts();
      setProducts(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Erreur lors du chargement des produits:', error);
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const response = await getProducts({ search: searchTerm });
      setProducts(response.data);
    } catch (error) {
      console.error('Erreur de recherche:', error);
    }
  };

  const filteredProducts = products.filter(product =>
    product.nom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const whatsappMessage = 'Bonjour je souhaite passer une commande Garba Choco';
  const whatsappLink = `https://wa.me/2250171773124?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <>
      {/* Navbar Glassmorphisme */}
      <Navbar expand="lg" className="glass-navbar fixed-top">
        <Container>
          <Navbar.Brand href="#home">
             <img src="/images/Logo.png" alt="" className='logo' />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbar-nav" />
          <Navbar.Collapse id="navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#hero">Accueil</Nav.Link>
              <Nav.Link href="#about">À propos</Nav.Link>
              <Nav.Link href="#products">Produits</Nav.Link>
              <Nav.Link href="#order">Commander</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Section Héros */}
      <section id="hero" className="hero-section">
        <Container fluid  className="hero-content">
          <Row className="align-items-center">
            <Col lg={6} className="text-white px-5">
              <h1 className="hero-title mb-4">Garba Choco</h1>
              <p className="lead fs-4 mb-4">
                Savourez l'authenticité du <strong>Garba</strong> ivoirien, 
                préparé avec passion et des ingrédients frais. Une explosion de saveurs 
                qui réveille vos papilles ! 🔥
              </p>
              <Button 
                href="#products" 
                size="lg" 
                className="px-5 py-3 rounded-pill"
                style={{
                  background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                  border: 'none',
                  fontWeight: '700',
                  boxShadow: '0 10px 30px rgba(255, 215, 0, 0.4)'
                }}
              >
                Découvrir nos produits
              </Button>
            </Col>
             {/* Section Héros
            <Col lg={6} className="text-center mt-4 mt-lg-0">
              <img 
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600" 
                alt="Garba"
                className="img-fluid rounded shadow-lg"
                style={{ maxHeight: '500px', objectFit: 'cover' }}
              />
            </Col>
            */}
          </Row>
        </Container>
      </section>

      {/* Section À propos */}
      <section id="about" className="py-5 bg-light">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="mb-4 mb-lg-0">
              <img 
                src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600" 
                alt="Cuisine"
                className="img-fluid rounded shadow"
              />
            </Col>
            <Col lg={6}>
              <h2 className="display-5 fw-bold mb-4" style={{ color: 'var(--red-pepper)' }}>
                Notre Histoire
              </h2>
              <p className="lead">
                <strong>Garba Choco</strong> est né de la passion pour la gastronomie 
                ivoirienne et le désir de partager des saveurs authentiques avec vous.
              </p>
              <p>
                Chaque plat est préparé avec soin, en utilisant des recettes 
                traditionnelles transmises de génération en génération. Notre mission : 
                vous offrir une expérience culinaire mémorable à chaque bouchée !
              </p>
              <ul className="list-unstyled fs-5">
                <li className="mb-2">✅ Ingrédients frais et locaux</li>
                <li className="mb-2">✅ Recettes authentiques</li>
                <li className="mb-2">✅ Livraison rapide</li>
                <li className="mb-2">✅ Prix abordables</li>
              </ul>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Section Produits */}
      <section id="products" className="py-5">
        <Container>
          <h2 className="display-4 fw-bold text-center mb-4" style={{ color: 'var(--red-pepper)' }}>
            Nos Délices
          </h2>
          <p className="text-center text-muted mb-5 fs-5">
            Découvrez notre sélection de plats préparés avec amour
          </p>

          {/* Barre de recherche */}
          <Row className="justify-content-center mb-5">
            <Col lg={6}>
              <Form onSubmit={handleSearch}>
                <div className="input-group input-group-lg">
                  <Form.Control
                    type="text"
                    placeholder="Rechercher un produit..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="border-2"
                  />
                  <Button 
                    type="submit" 
                    style={{ background: 'var(--gold)', border: 'none', color: '#000' }}
                  >
                    <FaSearch />
                  </Button>
                </div>
              </Form>
            </Col>
          </Row>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-warning" style={{ width: '3rem', height: '3rem' }}>
                <span className="visually-hidden">Chargement...</span>
              </div>
            </div>
          ) : (
            <Row className="g-4">
              {filteredProducts.map((product, index) => (
                <Col key={product._id} lg={4} md={6} className="fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <Card className="product-card">
                    <div style={{ overflow: 'hidden', height: '280px' }}>
                      <Card.Img 
                        variant="top" 
                        src={product.image.startsWith('http') ? product.image : `http://localhost:5000${product.image}`}
                        className="product-image"
                        alt={product.nom}
                      />
                    </div>
                    <Card.Body className="p-4">
                      <Card.Title className="fw-bold fs-4 mb-2">{product.nom}</Card.Title>
                      <div className="stars mb-3">
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} />
                        ))}
                      </div>
                      <Card.Text className="text-muted mb-3">
                        {product.description}
                      </Card.Text>
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="product-price">{product.prix.toLocaleString()} FCFA</span>
                        <Button 
                          variant="outline-danger" 
                          className="rounded-pill px-4"
                          style={{ fontWeight: '600' }}
                        >
                          Voir détails
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </Container>
      </section>

      {/* Section Commander par WhatsApp */}
      <section id="order" className="py-5 text-center" style={{ background: 'var(--cream-white)' }}>
        <Container>
          <h2 className="display-5 fw-bold mb-4">Prêt à savourer ?</h2>
          <p className="lead mb-5">Passez votre commande maintenant via WhatsApp !</p>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <Button className="whatsapp-btn">
              <FaWhatsapp className="me-2" /> Commander par WhatsApp
            </Button>
          </a>
        </Container>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-5">
        <Container>
          <Row>
            <Col lg={4} className="mb-4">
              <h5 className="fw-bold mb-3">🍲 Garba Choco</h5>
              <p>La meilleure cuisine ivoirienne à portée de main.</p>
            </Col>
            <Col lg={4} className="mb-4">
              <h5 className="fw-bold mb-3">Liens rapides</h5>
              <ul className="list-unstyled">
                <li><a href="#hero" className="text-white-50 text-decoration-none">Accueil</a></li>
                <li><a href="#about" className="text-white-50 text-decoration-none">À propos</a></li>
                <li><a href="#products" className="text-white-50 text-decoration-none">Produits</a></li>
              </ul>
            </Col>
            <Col lg={4} className="mb-4">
              <h5 className="fw-bold mb-3">Contact</h5>
              <p className="text-white-50">📞 +225 07 00 00 00 00</p>
              <p className="text-white-50">📧 contact@garbachoco.ci</p>
            </Col>
          </Row>
          <hr className="my-4 bg-white" />
          <p className="text-center text-white-50 mb-0">
            © 2024 Garba Choco. Tous droits réservés.
          </p>
        </Container>
      </footer>
    </>
  );
};

export default Home;