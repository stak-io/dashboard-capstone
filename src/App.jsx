import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Overview from "./pages/Overview";
import Projects from "./pages/Projects";
import Team from "./pages/Team";
import NotFound from "./pages/NotFound";
export default function App() {
return (
<Routes>
<Route path="/" element={<Layout />}>
<Route index element={<Overview />} />
<Route path="projects" element={<Projects />} />
<Route path="team" element={<Team />} />
<Route path="*" element={<NotFound />} />
</Route>
</Routes>
);
}
