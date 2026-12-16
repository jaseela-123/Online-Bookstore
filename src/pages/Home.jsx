import {Link } from 'react-router-dom'

function Home() {
  return (
    <div className="app">

      <header className="navbar">
        <h2>📚 Book Haven</h2>

        <nav>
          <a href="/">Home</a>
          <a href="/books">Books</a>
          <a href="/books">Categories</a>
          <a href="#about">About</a>
        </nav>

        <button className="login-btn">Login</button>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h1>Discover Your Next Favourite Book</h1>

          <p>
            Explore a world of stories, knowledge and imagination.
            Find the perfect book for every moment.
          </p>

         < Link to="/books" className="explore-btn">
              Explore More Books
        </Link>
        </div>
      </section>

      <footer id="about">
        <p>© 2026 Book Haven. All Rights Reserved.</p>
      </footer>

    </div>
  )
}

export default Home