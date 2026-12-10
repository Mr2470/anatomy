
import { useEffect, useRef, useState } from 'react'
import VergilPortal from './vergilPortal'
import './about.css'

function About() {
    const CREATORS = [
        {
            fullName: 'Arta Roshan',
            description: `I'm a student with a strong interest in technology, engineering, and science. I enjoy understanding how things work, solving complex problems, and turning ideas into real projects.

I'm particularly interested in programming and software development, where I can combine logical thinking with creativity to build useful things.

I believe in continuous improvement, independence, and challenging myself to go beyond what I already know. I'm always looking for new things to learn, new problems to solve, and opportunities to turn my ideas into something meaningful.
You can learn more about me at artaroshan.com.`,
            linktoimg: '/arta.jpg',
            linktoPortfolio: 'https://artaroshan.com'
        },
        {
            fullName: 'Ali Hossein Nejad',
            description: `I am a Biomedical Engineering student with a strong interest in science, technology, and innovation. I consider myself a responsible, ambitious, and analytical individual with a natural curiosity and a commitment to continuous learning. I am eager to expand my knowledge, develop my professional skills, and contribute to meaningful advancements in the field of biomedical engineering.`,
            linktoimg: '/mahan.jpg'
        }
    ]

    const containerRef = useRef(null)
    const portalStarted = useRef(false)

    const [portalOpen, setPortalOpen] = useState(false)

    const [entered, setEntered] = useState(
        () =>
            typeof IntersectionObserver === 'undefined' ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )

    const openPortal = (event) => {
        event.preventDefault()

        if (portalStarted.current) return

        portalStarted.current = true
        setPortalOpen(true)
    }

    const renderParagraph = (paragraph) => {
        const parts = paragraph.split('artaroshan.com')

        if (parts.length === 1) return paragraph

        return parts.map((part, index) => (
            <span key={index}>
                {part}
                {index < parts.length - 1 && (
                    <a
                        className="portfolioLink"
                        href={CREATORS[0].linktoPortfolio}
                        onClick={openPortal}
                    >
                        artaroshan.com
                    </a>
                )}
            </span>
        ))
    }

    useEffect(() => {
        const node = containerRef.current

        if (!node || entered) return

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setEntered(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
        )

        observer.observe(node)

        return () => observer.disconnect()
    }, [entered])

    return (
        <div
            ref={containerRef}
            className={'aboutCreatorsContainer' + (entered ? ' isVisible' : '')}
        >
            <header className="aboutIntro">
                <p className="aboutEyebrow">About the creators</p>
                <h2 className="aboutTitle">The people behind Anatomica</h2>
                <p className="aboutLead">
                    A closer look at the people who study, write and build this
                    anatomy project.
                </p>
            </header>

            <div className="aboutCreators">
                {CREATORS.map((creator, index) => (
                    <article
                        key={creator.fullName}
                        className="Card"
                        style={{ '--i': index }}
                    >
                        <div className="cardHead">
                            <span className="profileImageFrame">
                                <img
                                    src={creator.linktoimg}
                                    alt={creator.fullName}
                                    className="profileImage"
                                />
                            </span>
                            <h2>{creator.fullName}</h2>
                        </div>

                        <div className="cardBody">
                            {creator.description.split(/\n{2,}/).map((paragraph, position) => (
                                <p key={position} style={{ '--p': position }}>
                                    {renderParagraph(paragraph)}
                                </p>
                            ))}
                        </div>
                    </article>
                ))}
            </div>

            {portalOpen && <VergilPortal url={CREATORS[0].linktoPortfolio} />}
        </div>
    )
}

export default About
