import { useState } from 'react';

export default function Message({ messageColor }) {
  const [color, setColor] = useState(messageColor);
  return <div style={{ color }}>This is message</div>;
}
