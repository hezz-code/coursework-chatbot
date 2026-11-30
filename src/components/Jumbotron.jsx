import { Link } from "react-router-dom";

function Jumbotron() {
  return (
    <div className="jumbotron">
      <Link to="/chat" className="jumbotron-link">
        Try our chat bot →
      </Link>
    </div>
  );
}

export default Jumbotron;

