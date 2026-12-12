import usePluginInit from '../hooks/usePluginInit';
import { testimonials } from '../data/testimonials';

const Testimonials = () => {
  usePluginInit();

  return (
    <main>
      <a href="#" id="back-to-top" aria-label="Back to top"></a>


      {/* Page Header */}
      <section className="bg-dark text-light relative jarallax">
        <img src="/images/background/luxury_interior_hero.png" className="jarallax-img" alt="Testimonials" />
        <div className="container relative z-2">
          <div className="row gy-4 gx-5 align-items-center">
            <div className="col-md-8">
              <div className="spacer-double sm-hide"></div>
              <h1 className="mb-3 wow fadeInUp" data-wow-delay=".2s">Testimonials</h1>
              <ul className="crumb wow fadeInUp">
                <li><Link to="/">Home</Link></li>
                <li className="active">Testimonials</li>
              </ul>
            </div>
            <div className="col-md-4">
              <p className="mb-0 wow fadeInRight" data-wow-delay=".2s">
                Hear what our clients say about their experience working with our custom home building and commercial development team.
              </p>
            </div>
          </div>
        </div>
        <div className="gradient-edge-bottom h-50 op-6"></div>
        <div className="sw-overlay op-5"></div>
      </section>

      {/* Testimonials Grid */}
      <section>
        <div className="container">
          <div className="row g-4">
            {testimonials.map((t, i) => (
              <div key={i} className="col-lg-6 col-md-6 d-flex wow fadeInUp" data-wow-delay={`${i * 0.15}s`}>
                <div className="nivo-testimonial-card" style={{ width: '100%' }}>
                  <div>
                    <span className="d-stars d-block mb-3">
                      {[...Array(5)].map((_, s) => <i key={s} className="icofont-star" style={{ color: '#ffb606' }}></i>)}
                    </span>
                    <p className="mb-4">"{t.quote}"</p>
                  </div>
                  <div className="d-flex align-items-center">
                    <div className="d-flex align-items-center justify-content-center me-3" style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--border-color, rgba(0, 0, 0, 0.05))',
                      border: '1px solid var(--border-color, rgba(0, 0, 0, 0.08))',
                      color: 'var(--primary-color, #C3AF9B)',
                      fontSize: '16px',
                      flexShrink: 0
                    }}>
                      <i className="icofont-user"></i>
                    </div>
                    <span><strong>{t.author}</strong></span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Testimonials;

