import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface Recognition {
    name: string;
    platform?: string;
    achievement: string;
    status?: string;
    points?: string;
    description?: string;
}

const recognitions: Recognition[] = [
    {
        name: 'TradeLoop TCG',
        achievement: 'Hall of Fame Recognition',
        status: 'Recognized Security Researcher',
        description:
            'Successfully identified and responsibly disclosed a security vulnerability. The reported issue was fixed and verified by the security team.',
    },
    {
        name: 'Bugcrowd VDP',
        platform: 'Bugcrowd',
        achievement: 'Hall of Fame Recognition',
        points: '8 Bugcrowd Points',
    },
];

const TrophyIcon: React.FC = () => (
    <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="hof-trophy"
    >
        <path
            d="M8 4h8v4a4 4 0 0 1-8 0V4Zm0 2H5v2a4 4 0 0 0 4 4m7-6h3v2a4 4 0 0 1-4 4m-3 0v4m-4 4h8m-7-4h6v4H9v-4Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export const HallOfFame: React.FC = () => {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section id="hall-of-fame">
        <div className="wrap">
            <div className="eyebrow">06 / Bug Bounty Achievements</div>
            <div className="hof-heading">
                <div>
                    <h2 className="section-title">Bug Bounty Hall of Fame</h2>
                    <p className="hof-intro">
                        Responsible disclosure recognized by security programs.
                    </p>
                </div>
                <div className="hof-counter" aria-label="2 Hall of Fame Recognitions">
                    <span className="hof-counter-number">{recognitions.length}</span>
                    <span>Hall of Fame<br />Recognitions</span>
                </div>
            </div>

            <div className="hof-grid">
                {recognitions.map((recognition, index) => (
                    <motion.article
                        key={recognition.name}
                        className="hof-card"
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                        whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: shouldReduceMotion ? 0 : 0.4,
                            delay: shouldReduceMotion ? 0 : index * 0.12,
                        }}
                    >
                        <div className="hof-card-top">
                            <span className="hof-trophy-wrap"><TrophyIcon /></span>
                            <span className="hof-badge">HALL OF FAME</span>
                        </div>
                        <h3 className="hof-card-title">{recognition.name}</h3>
                        {recognition.platform && (
                            <div className="hof-detail">
                                <span>Platform</span>
                                <strong>{recognition.platform}</strong>
                            </div>
                        )}
                        <div className="hof-detail">
                            <span>Achievement</span>
                            <strong>{recognition.achievement}</strong>
                        </div>
                        {recognition.status && (
                            <div className="hof-detail">
                                <span>Status</span>
                                <strong>{recognition.status}</strong>
                            </div>
                        )}
                        {recognition.points && (
                            <div className="hof-detail">
                                <span>Points</span>
                                <strong>{recognition.points}</strong>
                            </div>
                        )}
                        {recognition.description && (
                            <p className="hof-description">{recognition.description}</p>
                        )}
                    </motion.article>
                ))}
            </div>
        </div>
        </section>
    );
};
