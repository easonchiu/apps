import { Link } from 'react-router-dom';
import './style.css';

export default function Footer() {
  return (
    <footer className="app-footer">
      <nav>
        <ul>
          <li><Link to="/privacy">Privacy Policy</Link></li>
          <li><Link to="/terms">Terms of Service</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/feedback">Feedback</Link></li>
        </ul>
      </nav>
      <p>Copyright © 2026 YSGAME Studio. All rights reserved.</p>
    </footer>
  );
}
