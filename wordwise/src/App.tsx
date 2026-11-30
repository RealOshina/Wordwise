import { Routes, Route, BrowserRouter } from 'react-router';

import Homepage from './pages/Homepage';
import Dashboard from './pages/Dashboard';
import Dictionary from './pages/Dictionary';
import GameMenu from './pages/GameMenu';
import Level from './pages/Level';
import Login from './pages/Login';
import Progress from './pages/Progress';
import Settings from './pages/Settings';
import Signup from './pages/Signup';
import Terms from './pages/Terms';

function App() {
    return (
        <div>
            <BrowserRouter>
                <Routes>
                    <Route path='/' element={<Homepage />} />
                    <Route path='/dashboard' element={<Dashboard />} />
                    <Route path='/dictionary' element={<Dictionary />} />
                    <Route path='/gamemenu' element={<GameMenu />} />
                    <Route path='/level' element={<Level />} />
                    <Route path='/login' element={<Login />} />
                    <Route path='/signup' element={<Signup />} />
                    <Route path='/progress' element={<Progress />} />
                    <Route path='/settings' element={<Settings />} />
                    <Route path='/terms' element={<Terms />} />
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;