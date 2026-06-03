import { useLocation } from 'wouter';
import Dashboard from './Dashboard';

export default function Home() {
  const [, navigate] = useLocation();

  // Rediriger automatiquement vers le Dashboard OliveChain
  return <Dashboard />;
}
