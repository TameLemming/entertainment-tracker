import { Outlet } from 'react-router-dom';
import Header from './Header';

const Layout = () => {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
            <div className="aurora-bg" />
            <div className="aurora-blob" style={{ top: '20%', left: '10%', width: '300px', height: '300px', background: '#8b5cf6' }} />
            <div className="aurora-blob" style={{ bottom: '20%', right: '10%', width: '400px', height: '400px', background: '#06b6d4', animationDelay: '-5s' }} />

            <Header />
            <main className="container" style={{
                flex: 1,
                position: 'relative',
                zIndex: 1,
                paddingTop: '2rem',
                paddingBottom: '4rem'
            }}>
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
