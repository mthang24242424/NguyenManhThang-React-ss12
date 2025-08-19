import './b6.css'

const Header = () => {
  return <div className="header">Header</div>;
};

const Menu = () => {
  return <div className="menu">Menu</div>;
};

const Main = () => {
  return <div className="main">Main</div>;
};

const Footer = () => {
  return <div className="footer">Footer</div>;
};

const AdminIndex = () => {
  return (
    <div className="container">
      <Header />
      <div className="body">
        <Menu />
        <div className="main-footer">
          <Main />
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default AdminIndex;