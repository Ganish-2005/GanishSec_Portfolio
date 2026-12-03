import React, { useState, useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';

interface TerminalProps {
    title?: string;
    isModal?: boolean;
    onClose?: () => void;
}

interface TerminalLine {
    text: string;
    className?: string;
}

const INIT_LINES: TerminalLine[] = [
    { text: '$ whoami', className: 'prompt-line' },
    { text: 'ganish', className: 'out' },
    { text: '', className: 'out' },
    { text: '$ role', className: 'prompt-line' },
    { text: 'cybersecurity enthusiast', className: 'out' },
    { text: '', className: 'out' },
    { text: '$ focus', className: 'prompt-line' },
    ...['VAPT', 'Red Team', 'Bug Bounty', 'Web Security', 'CTF'].map(f => ({ text: f, className: 'out' })),
    { text: '', className: 'out' },
    { text: '$ status', className: 'prompt-line' },
    { text: '[ONLINE]', className: 'ok' },
    { text: '', className: 'out' },
    { text: "$ type 'help' for commands", className: 'out' }
];

export const Terminal: React.FC<TerminalProps> = ({ title = "ganish@kali:~", isModal = false, onClose }) => {
    const [lines, setLines] = useState<TerminalLine[]>(INIT_LINES);
    const [inputVal, setInputVal] = useState('');
    const bodyRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (lines === INIT_LINES) {
            if (bodyRef.current) {
                bodyRef.current.scrollTop = 0;
            }
            return;
        }
        if (bodyRef.current) {
            bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
        }
    }, [lines]);

    const focusInput = () => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    };

    const handleCommand = (rawCmd: string) => {
        const trimmed = rawCmd.trim();
        if (!trimmed) return;

        const newLines = [...lines, { text: `$ ${trimmed}`, className: 'prompt-line' }];
        const lowerCmd = trimmed.toLowerCase();
        const [base, ...args] = lowerCmd.split(' ');

        const output: TerminalLine[] = [];

        switch (base) {
            case 'help':
                output.push({ text: 'Available commands:', className: 'out' });
                ['help', 'whoami', 'about', 'skills', 'projects', 'ctfs', 'writeups', 'certs', 'contact', 'github', 'resume', 'clear'].forEach(c => {
                    output.push({ text: `  ${c}`, className: 'out' });
                });
                break;

            case 'whoami':
                output.push({ text: 'ganish — cybersecurity enthusiast', className: 'out' });
                break;

            case 'about':
                output.push({ text: 'Aspiring cybersecurity professional focused on offensive security, VAPT, red teaming, bug bounty and CTFs.', className: 'out' });
                break;

            case 'role':
                output.push({ text: 'cybersecurity enthusiast', className: 'out' });
                break;

            case 'focus':
                ['VAPT', 'Red Team', 'Bug Bounty', 'Web Security', 'CTF'].forEach(f => {
                    output.push({ text: f, className: 'out' });
                });
                break;

            case 'status':
                output.push({ text: '[ONLINE]', className: 'ok' });
                break;

            case 'skills':
                portfolioData.arsenal.forEach(cat => {
                    output.push({ text: `${cat.title}:`, className: 'out' });
                    cat.items.forEach(i => {
                        output.push({ text: `  - ${i}`, className: 'out' });
                    });
                });
                break;

            case 'projects':
                portfolioData.projects.forEach(p => {
                    output.push({ text: `[${p.num}] ${p.name}`, className: 'out' });
                });
                output.push({ text: "Type: open <number> — e.g. open 01", className: 'out' });
                break;

            case 'ctfs':
                portfolioData.ctfPlatforms.forEach(p => {
                    output.push({ text: `${p.platform} — ${p.stat}`, className: 'out' });
                });
                break;

            case 'writeups':
                portfolioData.writeups.forEach(w => {
                    output.push({ text: `[${w.category}] ${w.title}`, className: 'out' });
                });
                break;

            case 'certs':
                portfolioData.certifications.forEach(c => {
                    output.push({ text: `${c.name} — ${c.status}`, className: 'out' });
                });
                break;

            case 'contact':
                output.push({ text: `Email: ${portfolioData.profile.email}`, className: 'out' });
                output.push({ text: `LinkedIn: ${portfolioData.profile.linkedin}`, className: 'out' });
                break;

            case 'github':
                output.push({ text: 'Opening GitHub...', className: 'out' });
                if (portfolioData.profile.github) {
                    window.open(portfolioData.profile.github, '_blank', 'noopener,noreferrer');
                }
                break;

            case 'resume':
                output.push({ text: 'Opening resume...', className: 'out' });
                if (portfolioData.profile.resumeUrl) {
                    window.open(portfolioData.profile.resumeUrl, '_blank', 'noopener,noreferrer');
                }
                break;

            case 'open':
                if (args[0]) {
                    const numStr = args[0].padStart(2, '0');
                    const proj = portfolioData.projects.find(p => p.num === numStr);
                    if (proj) {
                        output.push({ text: proj.name, className: 'out' });
                        output.push({ text: proj.desc, className: 'out' });
                        if (proj.github) {
                            output.push({ text: 'Opening GitHub...', className: 'out' });
                            window.open(proj.github, '_blank', 'noopener,noreferrer');
                        }
                    } else {
                        output.push({ text: 'No project with that number.', className: 'err' });
                    }
                } else {
                    output.push({ text: 'Usage: open <number> (e.g., open 01)', className: 'err' });
                }
                break;

            case 'clear':
                setLines([]);
                return;

            default:
                output.push({ text: `command not found: ${base} — type 'help'`, className: 'err' });
                break;
        }

        setLines([...newLines, ...output]);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleCommand(inputVal);
            setInputVal('');
        }
    };

    return (
        <div className="terminal flex flex-col h-full" onClick={focusInput}>
            <div className="terminal-head flex items-center gap-2">
                <span className="terminal-dot red"></span>
                <span className="terminal-dot amber"></span>
                <span className="terminal-dot green"></span>
                <span className="terminal-title">{title}</span>
                <span className="terminal-live">LIVE</span>
                {isModal && onClose && (
                    <button className="modal-close cursor-pointer" onClick={(e) => { e.stopPropagation(); onClose(); }} aria-label="Close terminal">✕</button>
                )}
            </div>
            <div
                className="terminal-body flex-1 overflow-y-auto"
                ref={bodyRef}
                tabIndex={0}
                aria-live="polite"
            >
                {lines.map((line, idx) => (
                    <div key={idx} className={`ln ${line.className || 'out'}`}>
                        {line.text}
                    </div>
                ))}
            </div>
            <div className="terminal-input-row flex items-center gap-2">
                <span className="caret">$</span>
                <input
                    ref={inputRef}
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    onKeyDown={handleKeyDown}
                    autoComplete="off"
                    spellCheck={false}
                    placeholder="type 'help'"
                    aria-label="Terminal command input"
                />
            </div>
        </div>
    );
};
