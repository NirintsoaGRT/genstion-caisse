import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './lib/les_page/Home';
import Profile from './lib/les_page/Profile';
import Stock from './lib/les_page/Stock';
import Achat from './lib/les_page/Achat';
import LogOut from './lib/les_page/LogOut';
import Help from './lib/les_page/Help';
import Parametre from './lib/les_page/Parametre';
import Layout from './Layout';
import { ThemeProvider } from './ThemeContext';
import { CherchProvider } from './ChercheContext';
import { NotifProvider } from './NotificationContext';
import { ProdProvider } from './ProduitContext';
import { SelectProvider } from './SelectContext';


export default function App(){
  return (
    <ThemeProvider>
      <SelectProvider>
      <ProdProvider>
      <NotifProvider>
      <CherchProvider>
      <Router>
        <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Profile" element={<Profile />} />
          <Route path="/Stock" element={<Stock />} />
          <Route path="/Achat" element={<Achat />} />
          <Route path="/LogOut" element={<LogOut />} />
          <Route path="/Help" element={<Help />} />
          <Route path="/Parametre" element={<Parametre />} />
        </Routes>
        </Layout>
      </Router>
      </CherchProvider>
      </NotifProvider>
      </ProdProvider>
      </SelectProvider>
      </ThemeProvider>
  );
}

