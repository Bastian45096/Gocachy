import KitsuneErrorIcon from '../ui/KitsuneErrorIcon';

const CSS = `
  .fe-err {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    background: rgba(255,107,107,.08);
    border: 1px solid rgba(255,107,107,.25);
    border-radius: 10px;
    font-size: 11px;
    color: #FF6B6B;
    animation: feShake .4s ease;
  }
  @keyframes feShake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-6px); }
    75% { transform: translateX(6px); }
  }
`;

interface FormErrorProps {
  message: string;
}

export default function FormError({ message }: FormErrorProps) {
  return (
    <>
      <style>{CSS}</style>
      <div className="fe-err">
        <KitsuneErrorIcon />
        <span>{message}</span>
      </div>
    </>
  );
}