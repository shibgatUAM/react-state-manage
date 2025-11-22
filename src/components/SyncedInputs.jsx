import { useState } from 'react';
import Input from './Input';

export default function SyncedInputs() {
  const [text, setText] = useState(''); // single source of truth

  const handleInputChange = (e) => {
    setText(e.target.value);
  };

  return (
    <div className="space-y-4">
      <Input label="First Input" value={text} onChange={handleInputChange} />
      <Input label="Second Input" value={text} onChange={handleInputChange} />
    </div>
  );
}
