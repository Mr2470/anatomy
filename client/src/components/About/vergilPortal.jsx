import { useCallback, useEffect, useRef, useState } from 'react'
import poster from './vergilPoster.jpg'
import './vergilPortal.css'

const VIDEO_SRC = '/vergil%20portal.mp4'

const tryPlay = (video, onBlocked) => {
    if (!video) return

    video.muted = false

    const retry = () => {
        video.play().catch((error) => {
            if (error && error.name === 'NotAllowedError') {
                video.muted = true
                video.play().catch(onBlocked)
                return
            }

            onBlocked()
        })
    }

    const attempt = video.play()

    if (!attempt || typeof attempt.then !== 'function') return

    attempt.catch(() => {
        if (video.readyState >= 2) {
            retry()
            return
        }

        video.addEventListener('canplay', retry, { once: true })
    })
}

function VergilPortal({ url }) {
    const videoRef = useRef(null)
    const finishedRef = useRef(false)

    const [playing, setPlaying] = useState(false)
    const [blocked, setBlocked] = useState(false)

    const finish = useCallback(() => {
        if (finishedRef.current) return
        finishedRef.current = true
        window.location.assign(url)
    }, [url])

    useEffect(() => {
        const video = videoRef.current
        const body = document.body
        const previousOverflow = body.style.overflow

        body.style.overflow = 'hidden'

        tryPlay(video, () => setBlocked(true))

        return () => {
            body.style.overflow = previousOverflow

            if (video) {
                video.pause()
                video.currentTime = 0
            }
        }
    }, [])

    const start = () => {
        setBlocked(false)
        tryPlay(videoRef.current, () => setBlocked(true))
    }

    return (
        <div
            className={
                'vergilPortal' +
                (playing ? ' isPlaying' : '') +
                (blocked ? ' isBlocked' : '')
            }
            role="dialog"
            aria-modal="true"
            style={{ '--vergilPoster': `url(${poster})` }}
            aria-label="Opening artaroshan.com"
        >
            <span className="vergilPortalGlow" aria-hidden="true" />

            <video
                ref={videoRef}
                className="vergilPortalVideo"
                src={VIDEO_SRC}
                playsInline
                preload="auto"
                onPlaying={() => setPlaying(true)}
                onEnded={finish}
                onError={finish}
            />

            <span className="vergilPortalVeil" aria-hidden="true" />

            {blocked && (
                <button className="vergilPortalButton" type="button" onClick={start}>
                    Tap to play
                </button>
            )}
        </div>
    )
}

export default VergilPortal
