import React, { useEffect } from 'react';
import { Writeup } from '../types/portfolio';

interface WriteupModalProps {
    writeup: Writeup | null;
    isOpen: boolean;
    onClose: () => void;
}

export const WriteupModal: React.FC<WriteupModalProps> = ({ writeup, isOpen, onClose }) => {
    // Listen for Escape key to close the modal
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen || !writeup) return null;

    return (
        <div
            id="wu-modal-overlay"
            className="show"
            onClick={(e) => {
                if ((e.target as HTMLElement).id === 'wu-modal-overlay') {
                    onClose();
                }
            }}
        >
            <div id="wu-modal">
                <button
                    className="modal-close cursor-pointer"
                    id="wu-modal-close"
                    onClick={onClose}
                    aria-label="Close writeup"
                    style={{ float: 'right' }}
                >
                    ✕
                </button>
                <div id="wu-modal-content">
                    <span className="wu-cat">{writeup.category}</span>
                    <h3>{writeup.title}</h3>
                    <div className="wu-meta">
                        Difficulty: {writeup.difficulty} · Date: {writeup.date}
                    </div>
                    <div className="wu-flow">
                        {writeup.flow}
                    </div>
                    <div className="wu-body">
                        {writeup.body}
                    </div>
                </div>
            </div>
        </div>
    );
};
