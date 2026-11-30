export default function Hero() {
  return (
    <div className="min-h-screen bg-base-200 p-6">

      
      <div className="hero bg-primary text-primary-content rounded-2xl min-h-72 shadow-xl">

        <div className="hero-content text-center">
          <div className="max-w-xl">

            <h1 className="text-4xl md:text-5xl font-bold">
              Welcome To Our Store
            </h1>

            <p className="py-6">
              Find your favorite products and enjoy
              an amazing shopping experience.
            </p>

            <button className="btn btn-secondary">
              Shop Now
            </button>

          </div>
        </div>

      </div>

     
      <h2 className="text-3xl font-bold text-center my-10">
        Why Choose Us?
      </h2>

      <div className="flex flex-wrap justify-center gap-6">

        <div className="card bg-base-100 w-full sm:w-72 shadow-xl">
          <div className="card-body items-center text-center">
            <i className="fa-solid fa-truck-fast text-5xl text-primary"></i>
            <h2 className="card-title">Fast Delivery</h2>
            <p>Get your orders delivered quickly and safely.</p>
          </div>
        </div>

        <div className="card bg-base-100 w-full sm:w-72 shadow-xl">
          <div className="card-body items-center text-center">
            <i className="fa-solid fa-shield-halved text-5xl text-secondary"></i>
            <h2 className="card-title">Secure Shopping</h2>
            <p>Enjoy a safe and reliable shopping experience.</p>
          </div>
        </div>

        <div className="card bg-base-100 w-full sm:w-72 shadow-xl">
          <div className="card-body items-center text-center">
            <i className="fa-solid fa-tags text-5xl text-accent"></i>
            <h2 className="card-title">Best Prices</h2>
            <p>Find great products at affordable prices.</p>
          </div>
        </div>

      </div>

    </div>
  );
}