import { useState } from 'react';

function sendMessage() {
  return new Promise((resolve) => {
    setTimeout(resolve, 2000);
  });
}

export default function FeedbackForm() {
  const [text, setText] = useState('');
  const [status, setStatus] = useState('typing');
  //   const [isSending, setIsSending] = useState(false);
  //   const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // setIsSending(true);
    setStatus('sending');
    await sendMessage(text);
    setStatus('sent');
    // setIsSending(false);
    // setIsSent(true);
  };

  const isSending = status === 'sending';
  const isSent = status === 'sent';

  if (isSent) {
    return <h1>Thanks for feedback!</h1>;
  }

  return (
    <div>
      <form className="ml-14 py-10" onSubmit={handleSubmit}>
        <p className="mb-4">How was your stay at The Prancing Pony?</p>
        <textarea
          className="border-2 border-gray-400"
          disabled={isSending}
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></textarea>
        <br />
        <button
          className="btn p-2 bg-slate-400 font-bold rounded-sm cursor-pointer"
          disabled={isSending}
          type="submit"
        >
          Send
        </button>
        {isSending && <p>Sending...</p>}
      </form>
    </div>
  );
}
