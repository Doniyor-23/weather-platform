import { useEffect, useRef, useState } from 'react';

export default function Section({ id, title, children, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id={id} ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`}>
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <h2 className="reveal-heading mb-10 text-4xl md:text-5xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}
