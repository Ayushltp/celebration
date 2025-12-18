import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import HomePage from './pages/HomePage';
import CelebrationPage from './pages/CelebrationPage';
import PageTransition from './components/PageTransition';

/**
 * App - Main application with routing and transitions
 */
function App() {
    const location = useLocation();

    return (
        <div className="min-h-screen">
            <AnimatePresence mode="wait">
                <Routes location={location} key={location.pathname}>
                    <Route
                        path="/"
                        element={
                            <PageTransition>
                                <HomePage />
                            </PageTransition>
                        }
                    />
                    <Route
                        path="/celebration"
                        element={
                            <PageTransition>
                                <CelebrationPage />
                            </PageTransition>
                        }
                    />
                </Routes>
            </AnimatePresence>
        </div>
    );
}

export default App;
