const CSS = `
  .zb-z {
    position: absolute;
    font-family: 'Unbounded', sans-serif;
    font-weight: 700;
    color: #38BDF8;
    opacity: 0;
    animation: zbFloat 2.2s ease-in-out infinite;
    pointer-events: none;
  }
  .zb-z.z1 { top: 2px; right: calc(50% - 55px); font-size: 11px; }
  .zb-z.z2 { top: -6px; right: calc(50% - 40px); font-size: 13px; animation-delay: .6s; }
  .zb-z.z3 { top: -14px; right: calc(50% - 24px); font-size: 15px; animation-delay: 1.2s; }
  @keyframes zbFloat {
    0%   { opacity: 0; transform: translateY(0) scale(.4); }
    25%  { opacity: .9; transform: translateY(-6px) scale(1); }
    100% { opacity: 0; transform: translateY(-22px) scale(.3); }
  }
`;

export default function ZzzBubbles() {
  return (
    <>
      <style>{CSS}</style>
      <span className="zb-z z1">z</span>
      <span className="zb-z z2">Z</span>
      <span className="zb-z z3">Z</span>
    </>
  );
}