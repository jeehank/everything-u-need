import React, { useState } from "react";
import PageLayout from "../components/layout/PageLayout";

interface Note {
  id: number;
  user: string;
  text: string;
  replies: { user: string; text: string }[];
}

const initialNotes: Note[] = [
  {
    id: 1,
    user: "Nova",
    text: "Just finished a quantum handshake!",
    replies: [
      { user: "Aria", text: "Congrats!" },
      { user: "You", text: "Nice work!" },
    ],
  },
  {
    id: 2,
    user: "Aria",
    text: "Session key rotated. Stay safe!",
    replies: [],
  },
];

const Notes = () => {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [noteText, setNoteText] = useState("");
  const [replyText, setReplyText] = useState("");
  const [replyingTo, setReplyingTo] = useState<number | null>(null);

  const handlePostNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    setNotes([
      {
        id: Date.now(),
        user: "You",
        text: noteText,
        replies: [],
      },
      ...notes,
    ]);
    setNoteText("");
  };

  const handleReply = (noteId: number) => {
    if (!replyText.trim()) return;
    setNotes(notes.map(note =>
      note.id === noteId
        ? { ...note, replies: [...note.replies, { user: "You", text: replyText }] }
        : note
    ));
    setReplyText("");
    setReplyingTo(null);
  };

  return (
    <PageLayout>
      <div className="container mx-auto p-8 max-w-xl">
        <h1 className="text-3xl font-bold text-white mb-6">Notes</h1>
        <form onSubmit={handlePostNote} className="mb-8 flex gap-2">
          <input
            type="text"
            value={noteText}
            onChange={e => setNoteText(e.target.value)}
            placeholder="Post a new note..."
            className="flex-1 px-4 py-3 rounded-xl bg-white/10 text-white border border-white/20 focus:outline-none focus:border-purple-500 shadow-sm"
          />
          <button
            type="submit"
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-semibold shadow-md transition-colors"
          >
            Post
          </button>
        </form>
        <div className="space-y-6">
          {notes.map(note => (
            <div key={note.id} className="bg-white/10 rounded-xl p-4 shadow">
              <span className="font-bold text-purple-300 mr-2">{note.user}:</span>
              <span className="text-white/90">{note.text}</span>
              <div className="mt-3 ml-6 space-y-2">
                {note.replies.map((reply, idx) => (
                  <div key={idx} className="bg-white/5 rounded-lg px-3 py-2">
                    <span className="font-bold text-blue-300 mr-2">{reply.user}:</span>
                    <span className="text-white/80">{reply.text}</span>
                  </div>
                ))}
                {replyingTo === note.id ? (
                  <form
                    onSubmit={e => {
                      e.preventDefault();
                      handleReply(note.id);
                    }}
                    className="flex gap-2 mt-2"
                  >
                    <input
                      type="text"
                      value={replyText}
                      onChange={e => setReplyText(e.target.value)}
                      placeholder="Reply..."
                      className="flex-1 px-3 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:border-blue-500"
                    />
                    <button
                      type="submit"
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold shadow-md transition-colors"
                    >
                      Send
                    </button>
                    <button
                      type="button"
                      className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-semibold shadow-md transition-colors"
                      onClick={() => { setReplyingTo(null); setReplyText(""); }}
                    >
                      Cancel
                    </button>
                  </form>
                ) : (
                  <button
                    className="mt-2 text-xs text-blue-400 hover:underline"
                    onClick={() => setReplyingTo(note.id)}
                  >
                    Reply
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
};

export default Notes;
