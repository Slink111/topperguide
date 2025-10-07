import React, { useState, useEffect } from 'react';
import './AdminPanel.css';

const AdminPanel = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [dashboardStats, setDashboardStats] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [uploadForm, setUploadForm] = useState({
    board: 'cbse',
    class: '10',
    subject: 'physics',
    type: 'mcqs',
    content: ''
  });
  const [pendingContent, setPendingContent] = useState([]);

  // Admin login
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username }),
      });

      const data = await response.json();
      if (data.success) {
        setIsLoggedIn(true);
        localStorage.setItem('adminToken', data.token);
        fetchDashboardStats();
      } else {
        alert('Login failed: ' + data.error);
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Login failed. Please try again.');
    }
  };

  // Fetch dashboard statistics
  const fetchDashboardStats = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('http://localhost:5000/api/admin/stats', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      setDashboardStats(data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  // Handle content upload
  const handleUpload = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('http://localhost:5000/api/admin/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(uploadForm),
      });

      const data = await response.json();
      if (data.success) {
        alert('Content uploaded successfully!');
        setUploadForm({
          board: 'cbse',
          class: '10',
          subject: 'physics',
          type: 'mcqs',
          content: ''
        });
      } else {
        alert('Upload failed: ' + data.error);
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('Upload failed. Please try again.');
    }
  };

  // Approve content
  const approveContent = async (contentId) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`http://localhost:5000/api/admin/approve/${contentId}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        alert('Content approved successfully!');
        // Refresh pending content list
        fetchPendingContent();
      }
    } catch (error) {
      console.error('Approval error:', error);
    }
  };

  // Reject content
  const rejectContent = async (contentId) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`http://localhost:5000/api/admin/reject/${contentId}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        alert('Content rejected!');
        // Refresh pending content list
        fetchPendingContent();
      }
    } catch (error) {
      console.error('Rejection error:', error);
    }
  };

  // Fetch pending content for approval
  const fetchPendingContent = async () => {
    try {
      // This would fetch from a real endpoint in production
      // For demo, we'll use mock data
      setPendingContent([
        {
          id: 'pending_1',
          board: 'cbse',
          class: '10',
          subject: 'physics',
          type: 'mcqs',
          content: 'Sample MCQ content',
          submittedAt: new Date().toISOString()
        },
        {
          id: 'pending_2',
          board: 'icse',
          class: '12',
          subject: 'chemistry',
          type: 'notes',
          content: 'Sample notes content',
          submittedAt: new Date().toISOString()
        }
      ]);
    } catch (error) {
      console.error('Error fetching pending content:', error);
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchDashboardStats();
      fetchPendingContent();
    }
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return (
      <div className="admin-login">
        <h2>Admin Login</h2>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Username:</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter admin username"
              required
            />
          </div>
          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>
          <button type="submit">Login</button>
        </form>
        <div className="login-hint">
          <p>Demo credentials: username = "tojodeepmaker111"</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <header className="admin-header">
        <h1>Topper Guide Admin Panel</h1>
        <button onClick={() => setIsLoggedIn(false)} className="logout-btn">
          Logout
        </button>
      </header>

      <nav className="admin-nav">
        <button 
          className={activeTab === 'dashboard' ? 'active' : ''}
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard
        </button>
        <button 
          className={activeTab === 'upload' ? 'active' : ''}
          onClick={() => setActiveTab('upload')}
        >
          Upload Content
        </button>
        <button 
          className={activeTab === 'approval' ? 'active' : ''}
          onClick={() => setActiveTab('approval')}
        >
          Content Approval
        </button>
        <button 
          className={activeTab === 'ai' ? 'active' : ''}
          onClick={() => setActiveTab('ai')}
        >
          AI Generation
        </button>
      </nav>

      <div className="admin-content">
        {activeTab === 'dashboard' && dashboardStats && (
          <div className="dashboard">
            <h2>Dashboard Overview</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Content</h3>
                <p className="stat-number">{dashboardStats.totalContent}</p>
              </div>
              <div className="stat-card">
                <h3>Approved Content</h3>
                <p className="stat-number">{dashboardStats.approvedContent}</p>
              </div>
              <div className="stat-card">
                <h3>Pending Approval</h3>
                <p className="stat-number">{dashboardStats.pendingApproval}</p>
              </div>
              <div className="stat-card">
                <h3>Total Users</h3>
                <p className="stat-number">{dashboardStats.totalUsers}</p>
              </div>
            </div>
            
            <div className="recent-activity">
              <h3>Recent Activity</h3>
              <ul>
                {dashboardStats.recentActivity.map((activity, index) => (
                  <li key={index}>
                    <strong>{activity.action}</strong> - {activity.subject} ({activity.time})
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'upload' && (
          <div className="upload-form">
            <h2>Upload New Content</h2>
            <form onSubmit={handleUpload}>
              <div className="form-row">
                <div className="form-group">
                  <label>Board:</label>
                  <select
                    value={uploadForm.board}
                    onChange={(e) => setUploadForm({...uploadForm, board: e.target.value})}
                  >
                    <option value="cbse">CBSE</option>
                    <option value="icse">ICSE</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Class:</label>
                  <select
                    value={uploadForm.class}
                    onChange={(e) => setUploadForm({...uploadForm, class: e.target.value})}
                  >
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                    <option value="11">11</option>
                    <option value="12">12</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Subject:</label>
                  <select
                    value={uploadForm.subject}
                    onChange={(e) => setUploadForm({...uploadForm, subject: e.target.value})}
                  >
                    <option value="physics">Physics</option>
                    <option value="chemistry">Chemistry</option>
                    <option value="biology">Biology</option>
                    <option value="computer">Computer Science</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Content Type:</label>
                  <select
                    value={uploadForm.type}
                    onChange={(e) => setUploadForm({...uploadForm, type: e.target.value})}
                  >
                    <option value="mcqs">MCQs</option>
                    <option value="notes">Notes</option>
                    <option value="hots">HOTS Questions</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Content (JSON format):</label>
                <textarea
                  value={uploadForm.content}
                  onChange={(e) => setUploadForm({...uploadForm, content: e.target.value})}
                  placeholder='Enter content in JSON format. Example: [{"question": "...", "options": ["...", "..."], "correctAnswer": "..."}]'
                  rows="10"
                  required
                />
              </div>

              <button type="submit">Upload Content</button>
            </form>
          </div>
        )}

        {activeTab === 'approval' && (
          <div className="approval-panel">
            <h2>Content Approval Queue</h2>
            {pendingContent.length === 0 ? (
              <p>No content pending approval.</p>
            ) : (
              <div className="content-list">
                {pendingContent.map((item) => (
                  <div key={item.id} className="content-item">
                    <div className="content-info">
                      <h4>{item.subject.toUpperCase()} - Class {item.class} ({item.board.toUpperCase()})</h4>
                      <p>Type: {item.type.toUpperCase()}</p>
                      <p>Submitted: {new Date(item.submittedAt).toLocaleString()}</p>
                      <pre className="content-preview">
                        {JSON.stringify(JSON.parse(item.content), null, 2)}
                      </pre>
                    </div>
                    <div className="approval-actions">
                      <button 
                        onClick={() => approveContent(item.id)}
                        className="approve-btn"
                      >
                        Approve
                      </button>
                      <button 
                        onClick={() => rejectContent(item.id)}
                        className="reject-btn"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="ai-panel">
            <h2>AI Content Generation</h2>
            <p>Use the AI generation features through the main application interface.</p>
            <p>Generated content will appear in the approval queue for review.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;