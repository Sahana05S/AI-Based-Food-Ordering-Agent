import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FaUserCircle, FaLock } from 'react-icons/fa';

const Login = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(username, password);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid py-5 bg-dark flex-grow-1 d-flex align-items-center" style={{ minHeight: '100%' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-5 col-md-8">
            <div className="p-5 wow fadeInUp" data-wow-delay="0.2s" style={{ background: 'rgba(15, 23, 43, 0.95)', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '15px'}}>
              <h5 className="section-title ff-secondary text-center text-primary fw-normal">Login</h5>
              <h1 className="text-white mb-4 text-center">Welcome Back</h1>
              
              {error && <div className="alert alert-danger p-2 text-center">{error}</div>}
              
              <form onSubmit={handleLogin}>
                <div className="row g-3">
                  <div className="col-12">
                    <div className="form-floating position-relative">
                      <input 
                        type="text" 
                        className="form-control bg-transparent border-primary text-white" 
                        id="username" 
                        placeholder="Username" 
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)} 
                        required 
                      />
                      <label htmlFor="username"><FaUserCircle className="me-2"/>Username</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating position-relative">
                      <input 
                        type="password" 
                        className="form-control bg-transparent border-primary text-white" 
                        id="password" 
                        placeholder="Password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        required 
                      />
                      <label htmlFor="password"><FaLock className="me-2"/>Password</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <button className="btn btn-primary w-100 py-3 mt-3" type="submit" disabled={loading}>
                      {loading ? 'Logging in...' : 'Log In'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
