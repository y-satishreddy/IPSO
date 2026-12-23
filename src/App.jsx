import { MotionConfig } from 'framer-motion';
import { AppRouter } from './routes/AppRouter.jsx';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppRouter />
    </MotionConfig>
  );
}

export default App;
