import { BrowserRouter } from 'react-router';
import { AppRoutes } from './routes';
import { TooltipProvider } from '@/components/ui/tooltip';

function App() {
  return (
    <BrowserRouter>
      <TooltipProvider>
        <AppRoutes />
      </TooltipProvider>
    </BrowserRouter>
  );
}

export default App;
