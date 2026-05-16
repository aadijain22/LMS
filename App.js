import React, { useState, useEffect } from 'react';
import Sidebar   from './components/Sidebar';
import Header    from './components/Header';
import { Toast } from './components/UI';
import Dashboard from './pages/Dashboard';
import Books     from './pages/Books';
import Members   from './pages/Members';
import Issues    from './pages/Issues';
import Reports   from './pages/Reports';
import Settings  from './pages/Settings';
import { INITIAL_BOOKS, INITIAL_MEMBERS, INITIAL_ISSUES } from './data';
import { isOverdue } from './utils';

// ─── Persist state in localStorage ──────────────────────────────────────────
const load = (key, fallback) => {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch { return fallback; }
};
const save = (key, val) => {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
};

export default function App() {
  const [tab,      setTab]      = useState('dashboard');
  const [books,    setBooks]    = useState(() => load('lms_books',   INITIAL_BOOKS));
  const [members,  setMembers]  = useState(() => load('lms_members', INITIAL_MEMBERS));
  const [issues,   setIssues]   = useState(() => load('lms_issues',  INITIAL_ISSUES));
  const [toast,    setToast]    = useState(null);
  const [modal,    setModal]    = useState(null);
  const [editItem, setEditItem] = useState(null);

  // Persist on change
  useEffect(() => save('lms_books',   books),   [books]);
  useEffect(() => save('lms_members', members), [members]);
  useEffect(() => save('lms_issues',  issues),  [issues]);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const openModal  = (name) => setModal(name);
  const closeModal = ()     => setModal(null);

  const overdueCount = issues.filter(isOverdue).length;

  const sharedProps = {
    books, setBooks,
    members, setMembers,
    issues, setIssues,
    showToast,
    modal, openModal, closeModal,
    editItem, setEditItem,
  };

  const renderPage = () => {
    switch (tab) {
      case 'dashboard': return <Dashboard books={books} members={members} issues={issues} />;
      case 'books':     return <Books     {...sharedProps} />;
      case 'members':   return <Members   {...sharedProps} />;
      case 'issues':    return <Issues    {...sharedProps} />;
      case 'reports':   return <Reports   books={books} members={members} issues={issues} />;
      case 'settings':  return <Settings  {...sharedProps} />;
      default:          return null;
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'DM Sans', sans-serif" }}>
      <Sidebar tab={tab} setTab={(t) => { setTab(t); setModal(null); setEditItem(null); }} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'auto' }}>
        <Header
          tab={tab}
          onAction={(action) => { setEditItem(null); openModal(action); }}
          issueCount={overdueCount}
        />
        <main style={{ flex: 1, padding: '2rem', background: '#f5f2ff' }}>
          {renderPage()}
        </main>
        <footer style={{ background: '#fff', borderTop: '1.5px solid #ede9fe', padding: '1rem 2rem', fontSize: 12, color: '#9ca3af', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>📚 LibraryPro — Minor Project 2025</span>
          <span>Built with React · Data saved in browser localStorage</span>
        </footer>
      </div>

      {toast && <Toast msg={toast.msg} type={toast.type} />}
    </div>
  );
}
