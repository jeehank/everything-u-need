import React, { useState } from 'react';
import PageLayout from '../components/layout/PageLayout';

const AI = () => {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<{ type: 'user' | 'ai'; text: string }[]>([]);

  // Dummy response function
  const getAIResponse = (query: string) => {
    const responses = {
      meeting: "You can schedule meetings on our Meetings page. Would you like me to take you there?",
      website: "This website is built with React, TypeScript, and Tailwind CSS. It features a beautiful LiquidEther background effect!",
      default: "I'm a demo AI assistant. I can help you learn about the website and schedule meetings. What would you like to know?"
    };

    if (query.toLowerCase().includes('meeting')) return responses.meeting;
    if (query.toLowerCase().includes('website')) return responses.website;
    return responses.default;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { type: 'user', text: question }]);

    // Get and add AI response
    const response = getAIResponse(question);
    setTimeout(() => {
      setMessages(prev => [...prev, { type: 'ai', text: response }]);
    }, 500);

    setQuestion('');
  };

  return (
    <PageLayout>
      <div className="container mx-auto p-8 max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-2">AI Assistant</h1>
          <p className="text-lg text-white/80 mb-2">Ask anything about the website or schedule meetings. This is a demo AI assistant.</p>
          <div className="flex justify-center gap-4 mb-4">
            <span className="inline-block bg-purple-600/30 text-white px-3 py-1 rounded-full text-xs">Website Help</span>
            <span className="inline-block bg-blue-600/30 text-white px-3 py-1 rounded-full text-xs">Meetings</span>
            <span className="inline-block bg-pink-600/30 text-white px-3 py-1 rounded-full text-xs">General</span>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg">
          {/* Chat Messages */}
          <div className="mb-6 h-[350px] overflow-y-auto flex flex-col gap-4">
            {messages.length === 0 && (
              <div className="text-center text-white/60 mt-12">Start the conversation by asking a question!</div>
            )}
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] p-4 rounded-xl shadow-md text-base ${
                    message.type === 'user'
                      ? 'bg-gradient-to-br from-purple-600/80 to-pink-500/80 text-white ml-auto'
                      : 'bg-white/20 text-white mr-auto border border-white/10'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
          </div>
          {/* Input Form */}
          <form onSubmit={handleSubmit} className="flex gap-2 items-center mt-2">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask me anything about the website..."
              className="flex-1 px-4 py-3 rounded-xl bg-white/10 text-white border border-white/20 focus:outline-none focus:border-purple-500 shadow-sm"
            />
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-semibold shadow-md transition-colors"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </PageLayout>
  );
};

export default AI;