import './b7.css';

function Header() {
  return <header className="header">Header</header>;
}

function Navbar() {
  return <nav className="navigation">Navigation</nav>;
}

function Menu() {
  return <aside className="menu">Menu</aside>;
}

function Cart() {
  return <div className="cart">Cart</div>;
}

function Main() {
  return (
    <main className="main">
      <div className="child">
        <Cart />
        <Cart />
        <Cart />
        <Cart />
      </div>
      <div className="child">
        <Cart />
        <Cart />
        <Cart />
        <Cart />
      </div>
      <div className="child">
        <Cart />
        <Cart />
        <Cart />
        <Cart />
      </div>
    </main>
  );
}

function Article() {
  return <article className="article">Article</article>;
}

function UserLayout() {
  return (
    <div className="container">
      <Header />
      <Navbar />
      <div className="content">
        <Menu />
        <Main />
        <Article />
      </div>
    </div>
  );
}

export default UserLayout;