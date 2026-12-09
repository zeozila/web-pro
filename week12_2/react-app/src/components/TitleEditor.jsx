import { useState, useEffect } from 'react';

// Exercise 1: document.title follows the input; cleanup puts "WebPro" back
export default function TitleEditor() {
  const [text, setText] = useState('');

  useEffect(() => {
    document.title = text || 'WebPro';
    return () => {
      document.title = 'WebPro'; // cleanup on unmount
    };
  }, [text]);

  return (
    <input
      value={text}
      onChange={e => setText(e.target.value)}
      placeholder="Type to change tab title…"
      aria-label="Tab title"
    />
  );
}
