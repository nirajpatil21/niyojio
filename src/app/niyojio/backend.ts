/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from '../../../utils/supabase/info';
import type { Project } from './ui';
import type { Account, Application, Role, Status } from './Workspace';

const configuredUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const configuredKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;
export const supabase = createClient(
  configuredUrl && configuredKey ? configuredUrl : `https://${projectId}.supabase.co`,
  configuredUrl && configuredKey ? configuredKey : publicAnonKey,
  { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } },
);
export const authRedirect = () => `${window.location.origin}${window.location.pathname}`;

export type Identity = { id: string; role: Role | 'admin'; account: Account; alerts: boolean };
export type Contract = {
  id: string; application_id: string; project_id: string; student_id: string; business_id: string;
  student_name: string; company: string; stipend_paise: number; status: 'active' | 'submitted' | 'approved' | 'settled' | 'cancelled'; delivery_note: string | null;
};
export type Notification = { id: string; title: string; read_at: string | null };
export type Payment = { id: string; contract_id: string; amount_paise: number; commission_paise: number; refunded_paise: number; status: string };
export type Certificate = { id: string; contract_id: string; verification_id: string; revoked_at: string | null };

type DbProject = {
  id: string; business_id: string; company: string; title: string; skills: string[]; duration_weeks: number;
  stipend_paise: number; work_mode: string; status: string; description: string; category_slug: string;
  deadline: string; positions: number; experience: string; available: boolean;
};
type DbApplication = { id: string; project_id: string; student_id: string; applicant_name: string; note: string; status: 'submitted' | 'accepted' | 'declined' | 'completed' };
const categories = ['technology','data','design','marketing','research','operations'];
const statuses: Record<DbApplication['status'], Status> = { submitted: 'Under review', accepted: 'Active', declined: 'Declined', completed: 'Completed' };
export const money = (paise: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: paise % 100 ? 2 : 0, maximumFractionDigits: paise % 100 ? 2 : 0 }).format(paise / 100);

function mapProject(row: DbProject, userId?: string): Project {
  return {
    id: row.id, company: row.company, title: row.title, skills: row.skills, duration: `${row.duration_weeks} ${row.duration_weeks === 1 ? 'week' : 'weeks'}`,
    budget: money(row.stipend_paise), location: row.work_mode, description: row.description, kind: Math.max(0, categories.indexOf(row.category_slug)),
    owned: row.business_id === userId, completed: row.status === 'completed', status: row.status, category: row.category_slug,
    stipendPaise: row.stipend_paise, durationWeeks: row.duration_weeks, deadline: row.deadline, positions: row.positions, experience: row.experience, available: row.available,
  };
}

export async function getIdentity(id: string, email: string): Promise<Identity> {
  const { data, error } = await supabase.from('users').select('id,role,active,alerts_enabled').eq('id', id).maybeSingle();
  if (error) throw error;
  if (!data || !data.active) throw Error('This account has no active NIYOJIO workspace. Contact your administrator.');
  if (data.role === 'admin') return { id, role: 'admin', account: { name: 'Administrator', email, summary: '', skills: '' }, alerts: data.alerts_enabled };
  if (data.role === 'student') {
    const { data: profile, error: failure } = await supabase.from('student_profiles').select('name,summary,skills,education,portfolio_url').eq('user_id', id).single();
    if (failure) throw failure;
    return { id, role: 'student', account: { name: profile.name, summary: profile.summary, skills: profile.skills.join(', '), email, education: profile.education, website: profile.portfolio_url }, alerts: data.alerts_enabled };
  }
  const { data: profile, error: failure } = await supabase.from('business_profiles').select('name,summary,website_url,verification').eq('user_id', id).single();
  if (failure) throw failure;
  return { id, role: 'business', account: { name: profile.name, summary: profile.summary, website: profile.website_url, verification: profile.verification, skills: '', email }, alerts: data.alerts_enabled };
}

export async function publishedProjects(): Promise<Project[]> {
  const { data, error } = await supabase.from('projects').select('*').eq('status','open').eq('available',true).gt('deadline',new Date().toISOString()).order('created_at', { ascending: false }).limit(6);
  if (error) throw error;
  return (data as DbProject[]).map(row => mapProject(row));
}

export async function loadWorkspace(identity: Identity) {
  const query = supabase.from('projects').select('*').order('created_at', { ascending: false }).limit(100);
  const [projects, apps, contracts, notifications, saved, payments, certificates] = await Promise.all([
    identity.role === 'business' ? query.eq('business_id', identity.id) : query.eq('status','open').eq('available',true).gt('deadline',new Date().toISOString()),
    supabase.from('applications').select('id,project_id,student_id,applicant_name,note,status').order('created_at', { ascending: false }).limit(250),
    supabase.from('contracts').select('*').order('created_at', { ascending: false }).limit(250),
    supabase.from('notifications').select('id,title,read_at').order('created_at', { ascending: false }).limit(30),
    supabase.from('saved_projects').select('project_id').limit(500),
    supabase.from('payments').select('id,contract_id,amount_paise,commission_paise,refunded_paise,status').order('created_at', { ascending: false }).limit(250),
    supabase.from('certificates').select('id,contract_id,verification_id,revoked_at').limit(250),
  ]);
  for (const result of [projects, apps, contracts, notifications, saved, payments, certificates]) if (result.error) throw result.error;
  const projectRows = (projects.data ?? []) as DbProject[];
  const appRows = (apps.data ?? []) as DbApplication[];
  const present = new Set(projectRows.map(row => row.id));
  const missing = [...new Set([...appRows.map(a => a.project_id), ...(contracts.data ?? []).map(c => c.project_id as string), ...(saved.data ?? []).map(row => row.project_id as string)].filter(id => !present.has(id)))];
  for (let offset = 0; offset < missing.length; offset += 80) {
    const result = await supabase.from('projects').select('*').in('id', missing.slice(offset, offset + 80));
    if (result.error) throw result.error;
    projectRows.push(...result.data as DbProject[]);
  }
  return {
    projects: projectRows.map(row => mapProject(row, identity.id)),
    applications: appRows.reverse().map((row): Application => ({ id: row.id, projectId: row.project_id, studentId: row.student_id, person: row.applicant_name, note: row.note, status: statuses[row.status], personal: row.student_id === identity.id })),
    contracts: contracts.data as Contract[], notifications: notifications.data as Notification[], saved: (saved.data ?? []).map(row => row.project_id as string),
    payments: payments.data as Payment[], certificates: certificates.data as Certificate[],
  };
}

export async function updateProfile(identity: Identity, account: Account) {
  const common = { name: account.name, summary: account.summary };
  const { error } = identity.role === 'student'
    ? await supabase.from('student_profiles').update({ ...common, skills: [...new Set(account.skills.split(',').map(s => s.trim()).filter(Boolean))], education: account.education ?? '', portfolio_url: account.website ?? '' }).eq('user_id', identity.id).select('user_id').single()
    : await supabase.from('business_profiles').update({ ...common, website_url: account.website ?? '' }).eq('user_id', identity.id).select('user_id').single();
  if (error) throw error;
}

export async function writeProject(project: Project) {
  const { error } = await supabase.rpc('save_project', {
    p_id: project.id || null, p_title: project.title, p_description: project.description, p_category: project.category,
    p_skills: project.skills, p_stipend: project.stipendPaise, p_duration: project.durationWeeks, p_deadline: project.deadline,
    p_positions: project.positions, p_experience: project.experience, p_mode: project.location,
  });
  if (error) throw error;
}

export async function action(name: string, args?: Record<string, unknown>) {
  const { error } = await supabase.rpc(name, args);
  if (error) throw error;
}

export function safeError(error: unknown) {
  if (error && typeof error === 'object') {
    const issue = error as { code?: string; status?: number; message?: string };
    if (issue.code === '23505') return 'You have already submitted this record.';
    if (issue.code === '42501') return 'Your account does not have permission to do that.';
    if (issue.code === '22023' || issue.code === '23514') return issue.code === '22023' && issue.message ? issue.message : 'Check the values and try again.';
    if (issue.code === 'PGRST205' || issue.code === 'PGRST202') return 'Database setup is incomplete. Apply the NIYOJIO migrations to the connected Supabase project.';
    if (issue.code === 'invalid_credentials') return 'The email or password is incorrect.';
    if (issue.code === 'email_not_confirmed') return 'Verify your email before signing in.';
    if (issue.status === 429) return 'Too many requests. Wait a moment and try again.';
    if (issue.message?.startsWith('This account has no active NIYOJIO workspace')) return issue.message;
  }
  return 'NIYOJIO couldn’t complete this request. Check your connection or try again.';
}
