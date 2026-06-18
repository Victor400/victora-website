import { useEffect, useState } from 'react';

function formatValue(value) {
  if (!value) {
    return '—';
  }

  const mappings = {
    '1_10': '1-10',
    '11_50': '11-50',
    '51_250': '51-250',
    '251_plus': '251+',

    under_5k: 'Under £5k',
    '5_10k': '£5k-£10k',
    '10_25k': '£10k-£25k',
    '25k_plus': '£25k+',

    '1_3_months': '1-3 Months',
    '3_6_months': '3-6 Months',
    '6_plus_months': '6+ Months',

    web_dev: 'Web Development',
    web_app: 'Web Application',
    internal_system: 'Internal System',
    mobile_app: 'Mobile Application',
    qa_automation: 'QA Automation',
    digital_transformation: 'Digital Transformation',

    low_priority: 'Low Priority',
    medium_priority: 'Medium Priority',
    high_priority: 'High Priority',
    qualified_opportunity: 'Qualified Opportunity',

    discovery_scheduled: 'Discovery Scheduled',
    proposal_sent: 'Proposal Sent',
  };

  return (
    mappings[value] ||
    String(value)
      .replaceAll('_', ' ')
      .replace(/\b\w/g, (letter) => letter.toUpperCase())
  );
}

function formatDate(value) {
  if (!value) {
    return '—';
  }

  return new Date(value).toLocaleString();
}

export default function LeadDetail() {
  const [lead, setLead] = useState(null);
  const [notes, setNotes] = useState([]);
  const [noteText, setNoteText] = useState('');
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [noteMessage, setNoteMessage] = useState('');
  const [isSavingNote, setIsSavingNote] = useState(false);

  const pathParts = window.location.pathname.split('/');
  const leadId = pathParts[pathParts.length - 1];

  useEffect(() => {
    async function fetchLead() {
      try {
        const response = await fetch(
          `http://127.0.0.1:8000/api/crm/leads/${leadId}/`,
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data?.message || 'Unable to load lead details.');
        }

        setLead(data.lead);
      } catch (error) {
        setErrorMessage(
          error.message ||
            'Unable to load lead details. Please make sure the backend server is running.',
        );
      }
    }

    async function fetchNotes() {
      try {
        const response = await fetch(
          `http://127.0.0.1:8000/api/crm/leads/${leadId}/notes/`,
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data?.message || 'Unable to load notes.');
        }

        setNotes(data.notes || []);
      } catch (error) {
        setNoteMessage(
          error.message ||
            'Unable to load notes. Please make sure the backend server is running.',
        );
      }
    }

    fetchLead();
    fetchNotes();
  }, [leadId]);

  async function handleSubmitNote(event) {
    event.preventDefault();

    if (!noteText.trim()) {
      setNoteMessage('Please enter a note before saving.');
      return;
    }

    setIsSavingNote(true);
    setNoteMessage('');

    const isEditing = Boolean(editingNoteId);
    const url = isEditing
      ? `http://127.0.0.1:8000/api/crm/notes/${editingNoteId}/`
      : `http://127.0.0.1:8000/api/crm/leads/${leadId}/notes/`;

    try {
      const response = await fetch(url, {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          note: noteText,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.message || 'Unable to save note. Please try again.',
        );
      }

      if (isEditing) {
        setNotes((currentNotes) =>
          currentNotes.map((note) =>
            note.id === editingNoteId ? data.note : note,
          ),
        );

        setNoteMessage('Note updated successfully.');
      } else {
        setNotes((currentNotes) => [data.note, ...currentNotes]);
        setNoteMessage('Note added successfully.');
      }

      setNoteText('');
      setEditingNoteId(null);
    } catch (error) {
      setNoteMessage(error.message || 'Unable to save note. Please try again.');
    } finally {
      setIsSavingNote(false);
    }
  }

  function handleEditNote(note) {
    setEditingNoteId(note.id);
    setNoteText(note.note);
    setNoteMessage('');
  }

  function handleCancelEdit() {
    setEditingNoteId(null);
    setNoteText('');
    setNoteMessage('');
  }

  if (errorMessage) {
    return (
      <section className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
          {errorMessage}
        </div>
      </section>
    );
  }

  if (!lead) {
    return (
      <section className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-slate-600">
          Loading lead details...
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <a
            href="/crm"
            className="text-sm font-semibold text-cyan-700 hover:text-cyan-800"
          >
            ← Back to CRM Dashboard
          </a>

          <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-700">
                Lead Detail
              </span>

              <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                {lead.name}
              </h1>

              <p className="mt-2 text-sm text-slate-500">{lead.email}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <span className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white">
                Score: {lead.lead_score}
              </span>

              <span className="rounded-full bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-700">
                {formatValue(lead.lead_temperature)}
              </span>

              <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
                {formatValue(lead.lead_category)}
              </span>

              <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                {formatValue(lead.status)}
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              Contact Information
            </h2>

            <div className="mt-5 space-y-4 text-sm">
              <DetailRow label="Name" value={lead.name} />
              <DetailRow label="Email" value={lead.email} />
              <DetailRow label="Company" value={lead.company} />
              <DetailRow label="Website" value={lead.website} />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              Lead Intelligence
            </h2>

            <div className="mt-5 space-y-4 text-sm">
              <DetailRow label="Lead Score" value={lead.lead_score} />
              <DetailRow
                label="Temperature"
                value={formatValue(lead.lead_temperature)}
              />
              <DetailRow
                label="Category"
                value={formatValue(lead.lead_category)}
              />
              <DetailRow label="Status" value={formatValue(lead.status)} />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="text-lg font-bold text-slate-950">
              Qualification Answers
            </h2>

            <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
              <DetailRow label="Service" value={formatValue(lead.service)} />
              <DetailRow
                label="System Type"
                value={formatValue(lead.system_type)}
              />
              <DetailRow
                label="Company Size"
                value={formatValue(lead.company_size)}
              />
              <DetailRow
                label="System Maturity"
                value={formatValue(lead.system_maturity)}
              />
              <DetailRow label="Timeline" value={formatValue(lead.timeline)} />
              <DetailRow label="Budget" value={formatValue(lead.budget)} />
            </div>

            <div className="mt-6 rounded-2xl bg-slate-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Biggest Challenge
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                {lead.challenge}
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-950">Notes</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Add internal context, follow-up actions, and discussion notes.
                </p>
              </div>

              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                {notes.length} note{notes.length === 1 ? '' : 's'}
              </span>
            </div>

            <form onSubmit={handleSubmitNote} className="mt-5">
              <textarea
                value={noteText}
                onChange={(event) => setNoteText(event.target.value)}
                rows="4"
                className="w-full resize-none rounded-2xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                placeholder="Add an internal note about this lead..."
              />

              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={isSavingNote}
                    className="rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSavingNote
                      ? 'Saving...'
                      : editingNoteId
                        ? 'Update Note'
                        : 'Add Note'}
                  </button>

                  {editingNoteId && (
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                  )}
                </div>

                {noteMessage && (
                  <p className="text-sm font-medium text-slate-600">
                    {noteMessage}
                  </p>
                )}
              </div>
            </form>

            <div className="mt-6 space-y-4">
              {notes.map((note) => (
                <div
                  key={note.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm leading-6 text-slate-700">
                        {note.note}
                      </p>

                      <p className="mt-3 text-xs text-slate-500">
                        Created: {formatDate(note.created_at)} · Updated:{' '}
                        {formatDate(note.updated_at)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleEditNote(note)}
                      className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-white"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ))}

              {notes.length === 0 && (
                <p className="rounded-2xl bg-slate-50 p-5 text-sm text-slate-500">
                  No notes have been added yet.
                </p>
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Status History</h2>

            <p className="mt-4 rounded-2xl bg-slate-50 p-5 text-sm text-slate-500">
              Status history will be expanded in a future workflow story.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              System Information
            </h2>

            <div className="mt-5 grid gap-4 text-sm">
              <DetailRow
                label="Created Date"
                value={formatDate(lead.created_at)}
              />
              <DetailRow
                label="Last Updated"
                value={formatDate(lead.updated_at)}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p className="mt-2 font-medium text-slate-900">{value || '—'}</p>
    </div>
  );
}
