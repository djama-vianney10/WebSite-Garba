// frontend/src/pages/Login.js
import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, InputGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { FaLock, FaEnvelope, FaEye, FaEyeSlash } from 'react-icons/fa';

const Login = () => {
  const [email, setEmail] = useState('');
  const [mot_de_passe, setMotDePasse] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(email, mot_de_passe);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }

    setLoading(false);
  };

  return (
    <div 
      style={{
        minHeight: '100vh',
        height: '100vh',
        width: '100vw',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
        padding: '2rem 1rem',
        position: 'fixed',
        top: 0,
        left: 0,
        overflow: 'auto'
      }}
    >
      {/* Animated background circles */}
      <div style={{
        position: 'fixed',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'rgba(255, 255, 255, 0.1)',
        top: '-250px',
        left: '-250px',
        animation: 'float 6s ease-in-out infinite',
        pointerEvents: 'none',
        zIndex: 0
      }} />
      <div style={{
        position: 'fixed',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'rgba(255, 215, 0, 0.1)',
        bottom: '-200px',
        right: '-200px',
        animation: 'float 8s ease-in-out infinite',
        pointerEvents: 'none',
        zIndex: 0
      }} />

      <Container style={{ position: 'relative', zIndex: 1 }}>
        <Row className="justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
          <Col xs={12} sm={10} md={8} lg={5} xl={4}>
            <Card 
              className="shadow-lg border-0"
              style={{
                borderRadius: '25px',
                background: 'rgba(255, 255, 255, 0.98)',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 25px 50px rgba(0, 0, 0, 0.2)',
                overflow: 'hidden',
                animation: 'slideUp 0.6s ease-out',
                position: 'relative',
                zIndex: 1
              }}
            >
              {/* Top gradient bar */}
              <div style={{
                height: '6px',
                background: 'linear-gradient(90deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
                width: '100%'
              }} />

              <Card.Body className="p-4">
                {/* Logo et titre */}
                <div className="text-center mb-3">
                  <div 
                    style={{
                      width: '70px',
                      height: '70px',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      borderRadius: '18px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 1rem',
                      fontSize: '2rem',
                      boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)',
                      transform: 'rotate(-5deg)',
                      transition: 'transform 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'rotate(0deg) scale(1.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'rotate(-5deg)'}
                  >
                    🍲
                  </div>
                  <h1 className="h4 fw-bold mb-1" style={{ 
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>
                    Garba Choco
                  </h1>
                  <p className="text-muted mb-0 small">Connectez-vous à votre espace</p>
                </div>

                {error && (
                  <Alert 
                    variant="danger" 
                    dismissible 
                    onClose={() => setError('')}
                    className="py-2 px-3 mb-3"
                    style={{
                      borderRadius: '10px',
                      border: 'none',
                      background: 'rgba(220, 53, 69, 0.1)',
                      color: '#dc3545',
                      fontSize: '0.85rem'
                    }}
                  >
                    <small>{error}</small>
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  {/* Email Input */}
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold small text-muted mb-1">
                      Adresse email
                    </Form.Label>
                    <InputGroup>
                      <InputGroup.Text 
                        style={{
                          background: 'linear-gradient(135deg, #f5f7fa 0%, #e9ecef 100%)',
                          border: '2px solid #e9ecef',
                          borderRight: 'none',
                          borderRadius: '10px 0 0 10px',
                          padding: '0.5rem 0.75rem'
                        }}
                      >
                        <FaEnvelope style={{ color: '#667eea', fontSize: '0.9rem' }} />
                      </InputGroup.Text>
                      <Form.Control
                        type="email"
                        placeholder="admin@garbachoco.ci"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{
                          border: '2px solid #e9ecef',
                          borderLeft: 'none',
                          borderRadius: '0 10px 10px 0',
                          padding: '0.5rem 0.75rem',
                          fontSize: '0.9rem',
                          transition: 'all 0.3s ease'
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = '#667eea';
                          e.target.previousSibling.style.borderColor = '#667eea';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = '#e9ecef';
                          e.target.previousSibling.style.borderColor = '#e9ecef';
                        }}
                      />
                    </InputGroup>
                  </Form.Group>

                  {/* Password Input */}
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold small text-muted mb-1">
                      Mot de passe
                    </Form.Label>
                    <InputGroup>
                      <InputGroup.Text 
                        style={{
                          background: 'linear-gradient(135deg, #f5f7fa 0%, #e9ecef 100%)',
                          border: '2px solid #e9ecef',
                          borderRight: 'none',
                          borderRadius: '10px 0 0 10px',
                          padding: '0.5rem 0.75rem'
                        }}
                      >
                        <FaLock style={{ color: '#667eea', fontSize: '0.9rem' }} />
                      </InputGroup.Text>
                      <Form.Control
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        value={mot_de_passe}
                        onChange={(e) => setMotDePasse(e.target.value)}
                        required
                        style={{
                          border: '2px solid #e9ecef',
                          borderLeft: 'none',
                          borderRight: 'none',
                          padding: '0.5rem 0.75rem',
                          fontSize: '0.9rem',
                          transition: 'all 0.3s ease'
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = '#667eea';
                          e.target.previousSibling.style.borderColor = '#667eea';
                          e.target.nextSibling.style.borderColor = '#667eea';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = '#e9ecef';
                          e.target.previousSibling.style.borderColor = '#e9ecef';
                          e.target.nextSibling.style.borderColor = '#e9ecef';
                        }}
                      />
                      <InputGroup.Text 
                        onClick={() => setShowPassword(!showPassword)}
                        style={{
                          background: 'linear-gradient(135deg, #f5f7fa 0%, #e9ecef 100%)',
                          border: '2px solid #e9ecef',
                          borderLeft: 'none',
                          borderRadius: '0 10px 10px 0',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          padding: '0.5rem 0.75rem'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = '#e9ecef'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'linear-gradient(135deg, #f5f7fa 0%, #e9ecef 100%)'}
                      >
                        {showPassword ? <FaEyeSlash style={{ color: '#667eea', fontSize: '0.9rem' }} /> : <FaEye style={{ color: '#667eea', fontSize: '0.9rem' }} />}
                      </InputGroup.Text>
                    </InputGroup>
                  </Form.Group>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className="w-100 fw-semibold"
                    disabled={loading}
                    style={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      border: 'none',
                      padding: '0.65rem',
                      borderRadius: '10px',
                      fontSize: '0.95rem',
                      boxShadow: '0 8px 20px rgba(102, 126, 234, 0.3)',
                      transition: 'all 0.3s ease',
                      transform: 'translateY(0)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 12px 28px rgba(102, 126, 234, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.3)';
                    }}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Connexion...
                      </>
                    ) : (
                      'Se connecter'
                    )}
                  </Button>
                </Form>

                {/* Footer Links */}
                <div className="text-center mt-3">
                  <a 
                    href="/" 
                    className="text-decoration-none fw-semibold small"
                    style={{ 
                      color: '#667eea',
                      transition: 'color 0.3s ease',
                      fontSize: '0.85rem'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#764ba2'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#667eea'}
                  >
                    ← Retour à l'accueil
                  </a>
                </div>

                {/* Test Account Info */}
                <div 
                  className="mt-3 p-2 text-center"
                  style={{
                    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
                    borderRadius: '10px',
                    border: '1px solid rgba(102, 126, 234, 0.1)'
                  }}
                >
                  <p className="mb-0 small fw-semibold" style={{ color: '#667eea', fontSize: '0.8rem' }}>
                    🔐 Compte de test
                  </p>
                  <p className="mb-0" style={{ fontSize: '0.75rem', color: '#6c757d' }}>
                    <strong>Email:</strong> admin@garbachoco.ci<br />
                    <strong>Mot de passe:</strong> admin123
                  </p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-20px) scale(1.05);
          }
        }
      `}</style>
    </div>
  );
};

export default Login;