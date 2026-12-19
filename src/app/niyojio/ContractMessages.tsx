import { useEffect, useState, type FormEvent } from 'react';
import { action, safeError, supabase, type Contract } from './backend';
import { Button, input } from './ui';

type Row = { id: string; sender_id: string; body: string; created_at: string };

export function ContractMessages({ contracts, userId, initialContract }: { contracts: Contract[]; userId: string; initialContract?: string }) {
  const [selected, setSelected] = useState(initialContract ?? '');
  const [state, setState] = useState<{ id: string; rows: Row[] } | null>(null);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const id = contracts.find(c => c.id === selected)?.id ?? contracts[0]?.id;
  useEffect(() => {
    if (!id) return;
    let current = true;
    const load = async () => {
      const result = await supabase.from('messages').select('id,sender_id,body,created_at').eq('contract_id', id).order('created_at',{ ascending: false }).limit(100);
      if (!current) return;
      if (result.error) { setError(safeError(result.error)); return; }
      setState({ id, rows: (result.data as Row[]).reverse() });
      void action('mark_contract_messages_read', { p_contract: id }).catch(() => {});
    };
    void load();
    const channel = supabase.channel(`niyojio-messages-${id}`).on('postgres_changes', { event:'INSERT', schema:'public',table:'messages',filter:`contract_id=eq.${id}` }, () => void load()).subscribe();
    return () => { current = false; void supabase.removeChannel(channel); };
  }, [id]);

  async function send(event: FormEvent) {
    event.preventDefault();
    const body = draft.trim();
    if (!id || !body || sending) return;
    setSending(true); setError('');
    try {
      await action('send_contract_message', { p_contract: id, p_body: body });
      setDraft('');
      const result = await supabase.from('messages').select('id,sender_id,body,created_at').eq('contract_id', id).order('created_at',{ ascending: false }).limit(100);
      if (result.error) throw result.error;
      setState({ id, rows: (result.data as Row[]).reverse() });
    } catch (failure) { setError(safeError(failure)); }
    finally { setSending(false); }
  }

  if (!id) return <p className="rounded-xl bg-ni-cream p-4 text-sm text-ni-muted">Conversations become available after a business accepts an application.</p>;
  const active = contracts.find(c => c.id === id);
  return <>
    <label className="grid max-w-xs gap-1.5 text-sm font-semibold">Conversation<select value={id} disabled={sending} onChange={event => { setSelected(event.target.value); setDraft(''); setError(''); }} className={input}>{contracts.map(c => <option key={c.id} value={c.id}>{c.student_id === userId ? c.company : c.student_name}</option>)}</select></label>
    <ul aria-label="Latest 100 messages" className="my-4 grid max-h-96 gap-2 overflow-y-auto">{state?.id === id && state.rows.map(row => <li key={row.id} className={`min-w-0 rounded-xl p-3 text-sm break-words ${row.sender_id === userId ? 'bg-ni-lavender/55' : 'bg-ni-cream'}`}><span className="block font-bold">{row.sender_id === userId ? 'You' : active?.student_id === userId ? active.company : active?.student_name}</span>{row.body}</li>)}</ul>
    {state?.id !== id && !error && <p role="status" className="mb-4 text-sm text-ni-muted">Loading messages…</p>}
    {state?.id === id && !state.rows.length && <p className="mb-4 text-sm text-ni-muted">No messages yet.</p>}
    {error && <p role="alert" className="mb-3 rounded-xl bg-ni-peach p-3 text-sm">{error}</p>}
    <form className="flex flex-wrap gap-2" onSubmit={send}><input className={`${input} min-w-0 flex-[1_1_12rem]`} value={draft} onChange={event => setDraft(event.target.value)} aria-label="Message" required maxLength={2000} placeholder="Write a message" /><Button disabled={sending || !draft.trim()} type="submit">Send</Button></form>
  </>;
}
