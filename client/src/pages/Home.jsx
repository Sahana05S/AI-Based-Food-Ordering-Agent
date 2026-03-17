import Hero from '../components/Hero';
import Menu from '../components/Menu';

const Home = () => {
  return (
    <>
      <Hero />
      <div className="container mt-n5 position-relative" style={{zIndex: 10}}>
        <div className="ai-panel p-4 mb-5 mx-auto" style={{maxWidth: '800px', transform: 'translateY(-30px)'}}>
          <div className="d-flex align-items-center">
            <div className="bg-primary rounded-circle p-3 d-flex align-items-center justify-content-center me-3" style={{width: '60px', height: '60px'}}>
              <span className="text-white fs-3">🤖</span>
            </div>
            <div>
              <h5 className="mb-1 text-dark fw-bold">AI Assistant</h5>
              <div className="text-primary d-flex align-items-center">
                Your request will appear here 
                <div className="typing-indicator ms-2">
                  <span></span><span></span><span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Menu />
    </>
  );
};

export default Home;
