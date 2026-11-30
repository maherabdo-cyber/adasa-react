export default function About() {
  return (
    <div className="min-h-screen bg-base-200 p-8">

      <h1 className="text-4xl font-bold text-center mb-3">
        About Us
      </h1>

      <p className="text-center text-base-content/60 mb-10">
        Learn more about our store and services
      </p>

      <div className="flex flex-wrap justify-center gap-6">

       
        <div className="card bg-base-100 shadow-xl w-full sm:w-80">
          <div className="card-body items-center text-center">
            <div className="text-5xl text-primary">
              <i className="fa-solid fa-bag-shopping"></i>
            </div>

            <h2 className="card-title">Our Products</h2>

            <p>
              Discover a wide collection of amazing products
              with great quality and affordable prices.
            </p>

            <div className="card-actions mt-4">
              <button className="btn btn-primary">Explore</button>
            </div>
          </div>
        </div>

      
        <div className="card bg-base-100 shadow-xl w-full sm:w-80">
          <div className="card-body items-center text-center">
            <div className="text-5xl text-secondary">
              <i className="fa-solid fa-star"></i>
            </div>

            <h2 className="card-title">Our Quality</h2>

            <p>
              We focus on providing high-quality products
              and a great shopping experience.
            </p>

            <div className="card-actions mt-4">
              <button className="btn btn-secondary">Discover</button>
            </div>
          </div>
        </div>

        
        <div className="card bg-base-100 shadow-xl w-full sm:w-80">
          <div className="card-body items-center text-center">
            <div className="text-5xl text-accent">
              <i className="fa-solid fa-headset"></i>
            </div>

            <h2 className="card-title">Customer Support</h2>

            <p>
              Our team is always ready to help you
              and answer your questions.
            </p>

            <div className="card-actions mt-4">
              <button className="btn btn-accent">Contact Us</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}