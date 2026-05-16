import { FINE_PER_DAY, LOAN_DAYS } from './data';

export const today = () => new Date().toISOString().split('T')[0];

export const addDays = (dateStr, n) => {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + n);
  return d.toISOString().split('T')[0];
};

export const daysBetween = (a, b) =>
  Math.floor((new Date(b) - new Date(a)) / 86400000);

export const calcFine = (dueDate) =>
  Math.max(0, daysBetween(dueDate, today())) * FINE_PER_DAY;

export const dueDate = (issueDate) => addDays(issueDate, LOAN_DAYS);

export const isOverdue = (issue) =>
  issue.status !== 'Returned' && daysBetween(issue.dueDate, today()) > 0;

export const getInitials = (name = '') =>
  name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

export const nextId = (arr) =>
  arr.length > 0 ? Math.max(...arr.map(x => x.id)) + 1 : 1;

export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric'
  });
};
