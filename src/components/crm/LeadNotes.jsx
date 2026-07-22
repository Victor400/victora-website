import { useEffect, useState } from 'react';

import {
  createLeadNote,
  getLeadNotes,
  updateLeadNote,
} from '../../services/leadNoteService';
import { formatDate } from '../../utils/formatters';

const NOTE_CHARACTER_LIMIT = 4000;

export default function LeadNotes({ leadId, onActivityUpdated }) {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState('');
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [editingText, setEditingText] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [updatingNoteId, setUpdatingNoteId] = useState(null);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  async function fetchNotes(showLoader = true) {
    try {
      if (showLoader) {
        setIsLoading(true);
      }

      setError('');

      const data = await getLeadNotes(leadId);
      setNotes(data.notes || []);
    } catch (requestError) {
      setError(requestError.message || 'Unable to load lead notes.');
    } finally {
      if (showLoader) {
        setIsLoading(false);
      }
    }
  }

  useEffect(() => {
    if (leadId) {
      fetchNotes();
    }
  }, [leadId]);

  async function handleCreateNote(event) {
    event.preventDefault();

    const trimmedNote = newNote.trim();

    if (!trimmedNote) {
      setError('Enter a note before saving.');
      return;
    }

    try {
      setIsCreating(true);
      setError('');
      setSuccessMessage('');

      const data = await createLeadNote(leadId, trimmedNote);

      setNotes((currentNotes) => [data.note, ...currentNotes]);
      setNewNote('');
      setSuccessMessage('Note added successfully.');

      if (onActivityUpdated) {
        await onActivityUpdated();
      }
    } catch (requestError) {
      setError(requestError.message || 'Unable to create lead note.');
    } finally {
      setIsCreating(false);
    }
  }

  function startEditing(note) {
    setEditingNoteId(note.id);
    setEditingText(note.note);
    setError('');
    setSuccessMessage('');
  }

  function cancelEditing() {
    setEditingNoteId(null);
    setEditingText('');
  }

  async function handleUpdateNote(noteId) {
    const trimmedNote = editingText.trim();

    if (!trimmedNote) {
      setError('A note cannot be empty.');
      return;
    }

    try {
      setUpdatingNoteId(noteId);
      setError('');
      setSuccessMessage('');

      const data = await updateLeadNote(noteId, trimmedNote);

      setNotes((currentNotes) =>
        currentNotes.map((note) => (note.id === noteId ? data.note : note)),
      );

      cancelEditing();
      setSuccessMessage('Note updated successfully.');
    } catch (requestError) {
      setError(requestError.message || 'Unable to update lead note.');
    } finally {
      setUpdatingNoteId(null);
    }
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700">
            Lead Notes
          </p>

          <h2 className="mt-2 text-xl font-bold text-slate-950">
            Notes workspace
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Record important conversations, requirements, decisions and
            follow-up information for this lead.
          </p>
        </div>

        {!isLoading && (
          <span className="inline-flex w-fit rounded-full bg-cyan-100 px-3 py-1 text-xs font-bold text-cyan-800">
            {notes.length} note{notes.length === 1 ? '' : 's'}
          </span>
        )}
      </div>

      <form
        onSubmit={handleCreateNote}
        className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-3 sm:mt-6 sm:p-5"
      >
        <label htmlFor="lead-note" className="text-sm font-bold text-slate-950">
          Add a new note
        </label>

        <textarea
          id="lead-note"
          rows="5"
          maxLength={NOTE_CHARACTER_LIMIT}
          value={newNote}
          onChange={(event) => {
            setNewNote(event.target.value);
            setError('');
            setSuccessMessage('');
          }}
          placeholder="Add meeting notes, customer requirements, risks or next actions..."
          className="mt-3 min-h-[140px] w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm leading-6 text-slate-700 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
        />

        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            {newNote.length} / {NOTE_CHARACTER_LIMIT} characters
          </p>

          <button
            type="submit"
            disabled={isCreating || !newNote.trim()}
            className={`rounded-xl px-5 py-3 text-sm font-semibold transition ${
              isCreating || !newNote.trim()
                ? 'cursor-not-allowed bg-slate-200 text-slate-500'
                : 'bg-slate-950 text-white hover:bg-slate-800'
            }`}
          >
            {isCreating ? 'Saving Note...' : 'Add Note'}
          </button>
        </div>
      </form>

      {successMessage && (
        <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
          {successMessage}
        </div>
      )}

      {error && (
        <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {isLoading && (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
          Loading lead notes...
        </div>
      )}

      {!isLoading && notes.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
          <p className="text-sm font-semibold text-slate-700">
            No lead notes yet
          </p>

          <p className="mt-2 text-sm text-slate-500">
            Add the first note to begin building the lead’s working history.
          </p>
        </div>
      )}

      {!isLoading && notes.length > 0 && (
        <div className="mt-6 space-y-4">
          {notes.map((note) => {
            const isEditing = editingNoteId === note.id;
            const isUpdating = updatingNoteId === note.id;

            return (
              <article
                key={note.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
              >
                {isEditing ? (
                  <>
                    <textarea
                      rows="5"
                      maxLength={NOTE_CHARACTER_LIMIT}
                      value={editingText}
                      onChange={(event) => setEditingText(event.target.value)}
                      className="w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm leading-6 text-slate-700 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                    />

                    <div className="mt-3 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                      <button
                        type="button"
                        onClick={cancelEditing}
                        disabled={isUpdating}
                        className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                      >
                        Cancel
                      </button>

                      <button
                        type="button"
                        onClick={() => handleUpdateNote(note.id)}
                        disabled={isUpdating || !editingText.trim()}
                        className={`rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition ${
                          isUpdating || !editingText.trim()
                            ? 'cursor-not-allowed bg-cyan-300'
                            : 'bg-cyan-700 hover:bg-cyan-800'
                        }`}
                      >
                        {isUpdating ? 'Saving...' : 'Save Changes'}
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="whitespace-pre-line text-sm leading-7 text-slate-700">
                      {note.note}
                    </p>

                    <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="text-xs text-slate-500">
                        <p>Created {formatDate(note.created_at)}</p>

                        {note.updated_at &&
                          note.updated_at !== note.created_at && (
                            <p className="mt-1">
                              Updated {formatDate(note.updated_at)}
                            </p>
                          )}
                      </div>

                      <button
                        type="button"
                        onClick={() => startEditing(note)}
                        className="inline-flex w-fit rounded-lg px-3 py-2 text-sm font-semibold text-cyan-700 transition hover:bg-cyan-50 hover:text-cyan-900"
                      >
                        Edit note
                      </button>
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
