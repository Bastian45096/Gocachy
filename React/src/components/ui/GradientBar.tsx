const CSS = `
  .gb-bar {
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    z-index: 5;
    background: linear-gradient(90deg, #0078D4, #38BDF8, #00AA88, #7C3AED, #E95420);
    animation: gbIn 1.5s .3s ease both;
    transform-origin: left;
  }
  @keyframes gbIn {
    from { transform: scaleX(0); }
    to   { transform: scaleX(1); }
  }
`;

export default function GradientBar() {
  return (
    <>
      <style>{CSS}</style>
      <div className="gb-bar" />
    </>
  );
}