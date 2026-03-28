import Sidebar from './Sidebar';
import TopBar from './TopBar';

export default function Layout({ children }) {
  return (
    <div className="app-container fade-in">
      <Sidebar />
      <div className="main-viewport flex-col w-full h-full">
        <TopBar />
        <main className="content-scroll">
          {children}
        </main>
      </div>
    </div>
  );
}
