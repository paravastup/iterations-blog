interface TerminalBlockProps {
  filename: string;
  statusText?: string;
  children: React.ReactNode;
}

export default function TerminalBlock({
  filename,
  statusText = 'all systems nominal',
  children,
}: TerminalBlockProps) {
  return (
    <div className="terminal-window" aria-hidden="true">
      <div className="terminal-titlebar">
        <span className="terminal-dot red" />
        <span className="terminal-dot yellow" />
        <span className="terminal-dot green" />
        <span className="terminal-title">{filename}</span>
      </div>
      <div className="terminal-body">{children}</div>
      <div className="terminal-status">
        <span className="status-dot" />
        <span className="status-text">{statusText}</span>
      </div>
    </div>
  );
}
