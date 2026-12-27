import {BrowserRouter, Routes, Route} from "react-router-dom";
import HomePage from "./pages/HomePage";
import Navbar from "./components/Navbar";
import ProjectileMotionPage from "./simulations/projectile-motion/ProjectileMotionPage";
import "./App.css"

function App() {
	return (
		<BrowserRouter>
		<Navbar />
			<Routes>
				<Route path="/" element={<HomePage />} />
				<Route path="/projectile-motion" element={<ProjectileMotionPage />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;