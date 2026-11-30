const CSS = `
  .fr-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 10px;
  }
  .fr-remember {
    display: flex;
    align-items: center;
    gap: 7px;
    color: #4C5563;
    cursor: pointer;
  }
  .fr-remember input { width: 14px; height: 14px; accent-color: #00AA88; }
  .fr-link {
    color: #38BDF8;
    text-decoration: none;
    font-size: 10px;
    transition: .2s;
  }
  .fr-link:hover { color: #00AA88; }
`;

interface FormRowProps {
  rememberLabel: string;
  rememberChecked?: boolean;
  linkText: string;
}

export default function FormRow({ rememberLabel, rememberChecked = true, linkText }: FormRowProps) {
  return (
    <>
      <style>{CSS}</style>
      <div className="fr-row">
        <label className="fr-remember">
          <input type="checkbox" defaultChecked={rememberChecked} /> {rememberLabel}
        </label>
        <a href="#" className="fr-link">{linkText}</a>
      </div>
    </>
  );
}