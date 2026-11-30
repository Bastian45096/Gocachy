import type { ButtonHTMLAttributes } from 'react';

const CSS = `
  .gbtn {
    position: relative;
    padding: 14px;
    border: none;
    border-radius: 12px;
    cursor: pointer;
    font-family: 'Unbounded', sans-serif;
    font-weight: 700;
    font-size: 12px;
    letter-spacing: .1em;
    text-transform: uppercase;
    color: #04070B;
    background: linear-gradient(90deg, #38BDF8, #00AA88);
    overflow: hidden;
    box-shadow: 0 12px 32px rgba(0,170,136,.3);
    transition: .3s cubic-bezier(.22,1,.36,1);
    width: 100%;
  }
  .gbtn::after {
    content: '';
    position: absolute;
    top: 0; left: -80%;
    width: 50%; height: 100%;
    background: linear-gradient(100deg, transparent, rgba(255,255,255,.5), transparent);
    transform: skewX(-20deg);
    transition: left .5s ease;
  }
  .gbtn:hover {
    transform: translateY(-2px);
    box-shadow: 0 16px 40px rgba(56,189,248,.4);
  }
  .gbtn:hover::after { left: 130%; }
  .gbtn:active { transform: translateY(0); }
  .gbtn:disabled { opacity: .5; cursor: wait; transform: none; }
  .gbtn:disabled::after { display: none; }
`;

interface GradientButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export default function GradientButton({ children, ...props }: GradientButtonProps) {
  return (
    <>
      <style>{CSS}</style>
      <button className="gbtn" {...props}>{children}</button>
    </>
  );
}