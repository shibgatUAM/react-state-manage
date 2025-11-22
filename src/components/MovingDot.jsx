import { useState } from 'react';

export default function MovingDot() {
  //   const [x, setX] = useState(0);
  //   const [y, setY] = useState(0);

  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handlePosition = (e) => {
    // setX(e.clientX);
    // setY(e.clientY);

    // console.dir(e);
    setPosition({
      x: e.clientX,
      y: e.clientY,
    });
  };

  return (
    <div className="relative w-screen h-screen" onPointerMove={handlePosition}>
      <div
        className="absolute bg-sky-500 rounded-full top-0 left-0 w-2 h-2"
        style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
      ></div>
    </div>
  );
}
