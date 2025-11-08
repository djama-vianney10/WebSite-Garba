// frontend/src/pages/Dashboard.js
import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Nav,
  Button,
  Card,
  Table,
  Modal,
  Form,
  Badge,
  Alert,
  Spinner,
} from "react-bootstrap";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaBox,
  FaShoppingCart,
  FaChartBar,
  FaSignOutAlt,
  FaPlus,
  FaEdit,
  FaTrash,
} from "react-icons/fa";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import { useAuth } from '../context/useAuth';
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getStats,
  deleteOrder,
  updateOrder,
  getOrders,
} from "../services/api";

// Enregistrement des composants Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="d-flex min-vh-100">
      {/* === Sidebar === */}
      <div
        className="sidebar p-4 text-white"
        style={{ width: "280px", background: "#111" }}
      >
        <h3 className="fw-bold mb-5 text-warning">🍲 Garba Choco</h3>

        <Nav className="flex-column gap-2">
          <SidebarLink to="/dashboard" icon={<FaHome />} text="Tableau de bord" />
          <SidebarLink to="/dashboard/products" icon={<FaBox />} text="Produits" />
          <SidebarLink to="/dashboard/orders" icon={<FaShoppingCart />} text="Commandes" />
          <SidebarLink to="/dashboard/stats" icon={<FaChartBar />} text="Statistiques" />
        </Nav>

        <Button
          variant="danger"
          className="w-100 mt-5 d-flex align-items-center justify-content-center"
          onClick={handleLogout}
        >
          <FaSignOutAlt className="me-2" /> Déconnexion
        </Button>
      </div>

      {/* === Contenu principal === */}
      <div className="flex-grow-1 bg-light p-4">
        <Routes>
          <Route path="/" element={<DashboardHome />} />
          <Route path="/products" element={<ProductsManagement />} />
          <Route path="/orders" element={<OrdersManagement />} />
          <Route path="/stats" element={<Statistics />} />
        </Routes>
      </div>
    </div>
  );
};

/* 🔹 Lien de la barre latérale */
const SidebarLink = ({ to, icon, text }) => (
  <Nav.Link
    as={Link}
    to={to}
    className="text-white fs-5 p-3 rounded hover-effect"
    style={{
      transition: "background 0.3s",
    }}
    onMouseEnter={(e) => (e.target.style.background = "rgba(255,255,255,0.1)")}
    onMouseLeave={(e) => (e.target.style.background = "transparent")}
  >
    <span className="me-3">{icon}</span> {text}
  </Nav.Link>
);

/* === PAGE D'ACCUEIL DU DASHBOARD === */
const DashboardHome = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const response = await getStats();
        setStats(response.data);
      } catch (error) {
        console.error("Erreur de chargement des statistiques :", error);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  if (loading)
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="warning" />
        <p className="mt-3">Chargement des statistiques...</p>
      </div>
    );

  if (!stats)
    return (
      <Alert variant="danger" className="text-center">
        Impossible de charger les statistiques.
      </Alert>
    );

  return (
    <Container fluid>
      <h2 className="fw-bold mb-4">Tableau de bord</h2>

      {/* Statistiques globales */}
      <Row className="g-4 mb-4">
        <StatCard title="Commandes aujourd'hui" value={stats.ordersToday} color="#FFC107" />
        <StatCard title="Commandes cette semaine" value={stats.ordersWeek} color="#FF5722" />
        <StatCard title="Commandes ce mois" value={stats.ordersMonth} color="#4CAF50" />
        <StatCard
          title="Revenus totaux"
          value={`${stats.revenue.toLocaleString()} FCFA`}
          color="#007BFF"
        />
      </Row>

      {/* Détails */}
      <Row className="g-4">
        <Col lg={6}>
          <DataList
            title="Produits les plus commandés"
            data={stats.topProducts}
            labelKey="produit"
            valueKey="total"
            unit="commandes"
          />
        </Col>

        <Col lg={6}>
          <DataList
            title="Statut des commandes"
            data={stats.ordersByStatus}
            labelKey="_id"
            valueKey="count"
            colorByStatus
          />
        </Col>
      </Row>
    </Container>
  );
};

/* 🔹 Composant Carte Statistique */
const StatCard = ({ title, value, color }) => (
  <Col lg={3} md={6}>
    <Card className="text-center shadow-sm border-0">
      <Card.Body>
        <h3 className="fw-bold" style={{ color }}>
          {value}
        </h3>
        <p className="text-muted mb-0">{title}</p>
      </Card.Body>
    </Card>
  </Col>
);

/* 🔹 Liste de données */
const DataList = ({ title, data, labelKey, valueKey, unit, colorByStatus }) => (
  <Card className="shadow-sm">
    <Card.Header className="bg-white">
      <h5 className="fw-bold mb-0">{title}</h5>
    </Card.Header>
    <Card.Body>
      {data && data.length > 0 ? (
        <ul className="list-unstyled mb-0">
          {data.map((item, i) => (
            <li key={i} className="p-3 mb-2 bg-light rounded">
              <div className="d-flex justify-content-between align-items-center">
                <span className="fw-bold text-capitalize">{item[labelKey]}</span>
                <Badge
                  bg={
                    colorByStatus
                      ? item._id === "livrée"
                        ? "success"
                        : item._id === "en attente"
                        ? "warning"
                        : "danger"
                      : "warning"
                  }
                  text={colorByStatus ? "light" : "dark"}
                >
                  {item[valueKey]} {unit || ""}
                </Badge>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted text-center py-3">Aucune donnée disponible</p>
      )}
    </Card.Body>
  </Card>
);


/* === GESTION DES PRODUITS === */
const ProductsManagement = () => {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ nom: "", description: "", prix: "", categorie: "Garba" });
  const [image, setImage] = useState(null);
  const [alert, setAlert] = useState({ show: false, message: "", type: "" });

  const showAlert = (message, type = "info") => {
    setAlert({ show: true, message, type });
    setTimeout(() => setAlert({ show: false, message: "", type: "" }), 3000);
  };

  const loadProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch {
      showAlert("Erreur de chargement des produits", "danger");
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.entries(form).forEach(([key, val]) => data.append(key, val));
    if (image) data.append("image", image);

    try {
      if (editing) {
        await updateProduct(editing._id, data);
        showAlert("Produit mis à jour avec succès", "success");
      } else {
        await createProduct(data);
        showAlert("Produit ajouté avec succès", "success");
      }
      loadProducts();
      handleClose();
    } catch {
      showAlert("Erreur lors de l'enregistrement du produit", "danger");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer ce produit ?")) return;
    try {
      await deleteProduct(id);
      showAlert("Produit supprimé avec succès", "success");
      loadProducts();
    } catch {
      showAlert("Erreur de suppression", "danger");
    }
  };

  const handleClose = () => {
    setShowModal(false);
    setEditing(null);
    setForm({ nom: "", description: "", prix: "", categorie: "Garba" });
    setImage(null);
  };

  return (
    <Container fluid>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Gestion des produits</h2>
        <Button
          style={{ background: "var(--gold)", border: "none", color: "#000" }}
          onClick={() => setShowModal(true)}
        >
          <FaPlus className="me-2" /> Ajouter un produit
        </Button>
      </div>

      {alert.show && <Alert variant={alert.type}>{alert.message}</Alert>}

      <Card className="shadow-sm">
        <Card.Body>
          <Table responsive hover>
            <thead className="bg-light">
              <tr>
                <th>Image</th>
                <th>Nom</th>
                <th>Description</th>
                <th>Prix</th>
                <th>Catégorie</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id}>
                  <td>
                    <img
                      src={
                        p.image?.startsWith("http")
                          ? p.image
                          : `http://localhost:5000${p.image}`
                      }
                      alt={p.nom}
                      style={{
                        width: "70px",
                        height: "70px",
                        objectFit: "cover",
                        borderRadius: "10px",
                      }}
                    />
                  </td>
                  <td className="fw-bold">{p.nom}</td>
                  <td>{p.description.slice(0, 50)}...</td>
                  <td className="fw-bold text-danger">
                    {p.prix.toLocaleString()} FCFA
                  </td>
                  <td>
                    <Badge bg="warning" text="dark">
                      {p.categorie}
                    </Badge>
                  </td>
                  <td>
                    <Button
                      variant="outline-primary"
                      size="sm"
                      className="me-2"
                      onClick={() => {
                        setEditing(p);
                        setForm({
                          nom: p.nom,
                          description: p.description,
                          prix: p.prix,
                          categorie: p.categorie,
                        });
                        setShowModal(true);
                      }}
                    >
                      <FaEdit />
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => handleDelete(p._id)}
                    >
                      <FaTrash />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* === Modal Produit === */}
      <Modal show={showModal} onHide={handleClose} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {editing ? "Modifier le produit" : "Ajouter un produit"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSave}>
            <Form.Group className="mb-3">
              <Form.Label>Nom</Form.Label>
              <Form.Control
                value={form.nom}
                onChange={(e) => setForm({ ...form, nom: e.target.value })}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                required
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Prix (FCFA)</Form.Label>
                  <Form.Control
                    type="number"
                    value={form.prix}
                    onChange={(e) => setForm({ ...form, prix: e.target.value })}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Catégorie</Form.Label>
                  <Form.Select
                    value={form.categorie}
                    onChange={(e) =>
                      setForm({ ...form, categorie: e.target.value })
                    }
                  >
                    <option value="Garba">Garba</option>
                    <option value="Accompagnement">Accompagnement</option>
                    <option value="Boisson">Boisson</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Image</Form.Label>
              <Form.Control
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
              />
              <Form.Text className="text-muted">
                {editing
                  ? "Laissez vide pour conserver l'image actuelle."
                  : "Formats : JPG, PNG, WEBP (max 5MB)"}
              </Form.Text>
            </Form.Group>

            <div className="text-end">
              <Button type="submit" variant="success">
                {editing ? "Mettre à jour" : "Ajouter"}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

// OrdersManagement Component (à ajouter dans Dashboard.js)
const OrdersManagement = () => {
  const [orders, setOrders] = useState([]);
  const [alert, setAlert] = useState({ show: false, message: '', type: '' });

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const response = await getOrders();
      setOrders(response.data);
    } catch (error) {
      showAlert('Erreur de chargement des commandes', error);
    }
  };

  const showAlert = (message, type) => {
    setAlert({ show: true, message, type });
    setTimeout(() => setAlert({ show: false, message: '', type: '' }), 3000);
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateOrder(id, { statut: newStatus });
      showAlert('Commande mise à jour avec succès', 'success');
      loadOrders();
    } catch (error) {
      showAlert('Erreur lors de la mise à jour', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Voulez-vous vraiment supprimer cette commande ?')) {
      try {
        await deleteOrder(id);
        showAlert('Commande supprimée avec succès', 'success');
        loadOrders();
      } catch (error) {
        showAlert('Erreur lors de la suppression', error);
      }
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'livrée':
        return <Badge bg="success">Livrée</Badge>;
      case 'en attente':
        return <Badge bg="warning" text="dark">En attente</Badge>;
      case 'annulée':
        return <Badge bg="danger">Annulée</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  return (
    <Container fluid>
      <h2 className="mb-4 fw-bold">Gestion des commandes</h2>

      {alert.show && (
        <Alert variant={alert.type} dismissible onClose={() => setAlert({ ...alert, show: false })}>
          {alert.message}
        </Alert>
      )}

      <Card className="shadow-sm">
        <Card.Body>
          <Table responsive hover>
            <thead className="bg-light">
              <tr>
                <th>Date</th>
                <th>Client</th>
                <th>Téléphone</th>
                <th>Produit</th>
                <th>Quantité</th>
                <th>Montant</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>{new Date(order.createdAt).toLocaleDateString('fr-FR')}</td>
                  <td className="fw-bold">{order.client_nom}</td>
                  <td>{order.client_telephone}</td>
                  <td>{order.produit_id?.nom || 'N/A'}</td>
                  <td className="text-center">{order.quantite}</td>
                  <td className="fw-bold" style={{ color: 'var(--red-pepper)' }}>
                    {order.montant_total.toLocaleString()} FCFA
                  </td>
                  <td>
                    <Form.Select
                      size="sm"
                      value={order.statut}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      style={{ width: '150px' }}
                    >
                      <option value="en attente">En attente</option>
                      <option value="livrée">Livrée</option>
                      <option value="annulée">Annulée</option>
                    </Form.Select>
                  </td>
                  <td>
                    <Button 
                      variant="outline-danger" 
                      size="sm"
                      onClick={() => handleDelete(order._id)}
                    >
                      <FaTrash />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          {orders.length === 0 && (
            <div className="text-center py-5 text-muted">
              <FaShoppingCart size={50} className="mb-3 opacity-50" />
              <p>Aucune commande pour le moment</p>
            </div>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

// Statistics Component (à ajouter dans Dashboard.js)
const Statistics = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const response = await getStats();
      setStats(response.data);
    } catch (error) {
      console.error('Erreur de chargement des statistiques:', error);
    }
  };

  if (!stats) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-warning" style={{ width: '3rem', height: '3rem' }}>
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  // Données pour les graphiques
  const ordersChartData = {
    labels: ['Aujourd\'hui', 'Cette semaine', 'Ce mois', 'Total'],
    datasets: [{
      label: 'Commandes',
      data: [stats.ordersToday, stats.ordersWeek, stats.ordersMonth, stats.ordersTotal],
      backgroundColor: [
        'rgba(255, 215, 0, 0.6)',
        'rgba(220, 20, 60, 0.6)',
        'rgba(34, 139, 34, 0.6)',
        'rgba(30, 144, 255, 0.6)'
      ],
      borderColor: [
        'rgba(255, 215, 0, 1)',
        'rgba(220, 20, 60, 1)',
        'rgba(34, 139, 34, 1)',
        'rgba(30, 144, 255, 1)'
      ],
      borderWidth: 2
    }]
  };

  const topProductsData = {
    labels: stats.topProducts.map(p => p.produit),
    datasets: [{
      label: 'Quantité vendue',
      data: stats.topProducts.map(p => p.total),
      backgroundColor: 'rgba(255, 215, 0, 0.6)',
      borderColor: 'rgba(255, 215, 0, 1)',
      borderWidth: 2
    }]
  };

  const statusData = {
    labels: stats.ordersByStatus.map(s => s._id.charAt(0).toUpperCase() + s._id.slice(1)),
    datasets: [{
      data: stats.ordersByStatus.map(s => s.count),
      backgroundColor: [
        'rgba(34, 139, 34, 0.6)',
        'rgba(255, 215, 0, 0.6)',
        'rgba(220, 20, 60, 0.6)'
      ],
      borderColor: [
        'rgba(34, 139, 34, 1)',
        'rgba(255, 215, 0, 1)',
        'rgba(220, 20, 60, 1)'
      ],
      borderWidth: 2
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          font: {
            size: 14,
            weight: 'bold'
          }
        }
      }
    }
  };

  return (
    <Container fluid>
      <h2 className="mb-4 fw-bold">Statistiques détaillées</h2>

      <Row className="g-4 mb-4">
        <Col lg={3} md={6}>
          <Card className="stat-card text-center h-100">
            <Card.Body>
              <h2 className="fw-bold" style={{ color: 'var(--gold)' }}>
                {stats.ordersTotal}
              </h2>
              <p className="text-muted mb-0">Commandes totales</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6}>
          <Card className="stat-card text-center h-100">
            <Card.Body>
              <h2 className="fw-bold" style={{ color: 'var(--red-pepper)' }}>
                {stats.ordersMonth}
              </h2>
              <p className="text-muted mb-0">Commandes ce mois</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6}>
          <Card className="stat-card text-center h-100">
            <Card.Body>
              <h2 className="fw-bold" style={{ color: 'var(--green-basil)' }}>
                {stats.ordersWeek}
              </h2>
              <p className="text-muted mb-0">Cette semaine</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6}>
          <Card className="stat-card text-center h-100">
            <Card.Body>
              <h2 className="fw-bold text-primary">
                {stats.revenue.toLocaleString()}
              </h2>
              <p className="text-muted mb-0">Revenus (FCFA)</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-4">
        <Col lg={6}>
          <Card className="shadow-sm h-100">
            <Card.Header className="bg-white">
              <h5 className="mb-0 fw-bold">Évolution des commandes</h5>
            </Card.Header>
            <Card.Body>
              <Bar data={ordersChartData} options={chartOptions} />
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6}>
          <Card className="shadow-sm h-100">
            <Card.Header className="bg-white">
              <h5 className="mb-0 fw-bold">Statut des commandes</h5>
            </Card.Header>
            <Card.Body>
              <Doughnut data={statusData} options={chartOptions} />
            </Card.Body>
          </Card>
        </Col>

        <Col lg={12}>
          <Card className="shadow-sm">
            <Card.Header className="bg-white">
              <h5 className="mb-0 fw-bold">Produits les plus populaires</h5>
            </Card.Header>
            <Card.Body>
              <Line data={topProductsData} options={chartOptions} />
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};



// Export components
export { ProductsManagement, OrdersManagement, Statistics };

export default Dashboard;