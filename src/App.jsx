import Page from './components/scaffolds/Page';
import JourneyBuilderPage from './pages/JourneyBuilderPage';

export default function App() {
  return <Page side={<div>Side</div>} main={<JourneyBuilderPage />} />;
}
