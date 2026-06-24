import { Routes } from 'react-router-dom';
import { routes } from './routes/AppRoutes.jsx';

export default function App() {
  return <Routes>{routes.map((r) => r)}</Routes>;
}
