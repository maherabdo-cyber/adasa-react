import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-neutral text-neutral-content mt-10">

      <div className="footer sm:footer-horizontal p-10 max-w-7xl mx-auto">

        
        <aside>
          <div className="flex items-center gap-3">
            <div className="text-4xl text-primary">
              <i className="fa-solid fa-bag-shopping"></i>
            </div>

            <h2 className="text-2xl font-bold">
              ShopStore
            </h2>
          </div>

          <p className="max-w-xs leading-7">
            Your favorite online shopping destination.
            Discover amazing products with the best prices
            and enjoy a wonderful shopping experience.
          </p>

        </aside>

        
        <nav>
          <h6 className="footer-title">Quick Links</h6>

          <Link to="/" className="link link-hover">Home</Link>

          <Link to="/about" className="link link-hover">About</Link>

          <Link to="/hero" className="link link-hover">Hero</Link>

        </nav>

       
        <nav>
          <h6 className="footer-title">Our Services</h6>

          <a className="link link-hover">Fast Delivery</a>

          <a className="link link-hover">Secure Shopping</a>

          <a className="link link-hover">Customer Support</a>

        </nav>

       
        <nav>
          <h6 className="footer-title">Follow Us</h6>

          <div className="flex gap-4 text-2xl">

            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <i className="fa-brands fa-facebook hover:text-primary transition"></i>
            </a>

            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <i className="fa-brands fa-instagram hover:text-primary transition"></i>
            </a>

            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <i className="fa-brands fa-linkedin hover:text-primary transition"></i>
            </a>

            <a href="https://github.com" target="_blank" rel="noreferrer">
              <i className="fa-brands fa-github hover:text-primary transition"></i>
            </a>

          </div>
        </nav>

      </div>

      
      <div className="border-t border-base-300/20">

        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between items-center gap-3">

          <p className="text-sm">
            © 2026 ShopStore. All Rights Reserved.
          </p>

          <p className="text-sm">
            Made with ❤️ using React
          </p>

        </div>

      </div>

    </footer>
  );
}