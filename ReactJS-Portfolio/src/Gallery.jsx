import React, { useRef } from 'react';
import { useBrowserLayoutEffect } from './effects';

const isVideo = path => /\.(mp4|webm|ogg)$/i.test(path);

export function Gallery({ paths, onOpen }) {
    const items = paths.split('|');
    const drag = useRef(null);

    function start(event) {
        if (event.target.closest('.project-video-play')) return;
        const track = event.currentTarget;
        drag.current = {
            x: event.clientX, scroll: track.scrollLeft,
            image: event.target.closest('img'), moved: false
        };
        track.classList.add('is-dragging');
        track.setPointerCapture(event.pointerId);
    }

    function move(event) {
        if (!drag.current) return;
        event.preventDefault();
        const distance = event.clientX - drag.current.x;
        if (Math.abs(distance) > 5) drag.current.moved = true;
        event.currentTarget.scrollLeft = drag.current.scroll - distance;
    }

    function stop(event) {
        const press = drag.current;
        if (!press) return;
        const track = event.currentTarget;
        drag.current = null;
        track.classList.remove('is-dragging');
        if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
        if (!press.moved && press.image && event.type !== 'lostpointercapture') {
            onOpen({ items, index: Number(press.image.dataset.galleryIndex) });
        }
    }

    return (
        <div className="project-gallery mb-4" data-gallery={paths}>
            <div className="project-gallery-track" onPointerDown={start} onPointerMove={move}
                onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop}>
                {items.map((path, index) => isVideo(path) ? (
                    <div key={path} className="project-gallery-video-card" data-gallery-index={index}>
                        <video src={path} preload="auto" playsInline muted className="project-gallery-video"
                            onLoadedData={event => {
                                event.currentTarget.currentTime = 0.1;
                                event.currentTarget.pause();
                            }} />
                        <button type="button" className="project-video-play" aria-label="Open and play project video"
                            onClick={() => onOpen({ items, index })}><span aria-hidden="true">&#9654;</span></button>
                    </div>
                ) : (
                    <img key={path} src={path} alt={'Project image ' + (index + 1)} data-gallery-index={index}
                        draggable={false} onDragStart={event => event.preventDefault()} />
                ))}
            </div>
            <span className="gallery-counter" aria-live="polite">{items.length} items</span>
        </div>
    );
}

export function MediaViewer({ viewer, setViewer }) {
    const path = viewer?.items[viewer.index];
    const video = isVideo(path);
    const open = Boolean(viewer);
    useBrowserLayoutEffect(() => {
        document.body.classList.toggle('image-modal-open', open);
        return () => document.body.classList.remove('image-modal-open');
    }, [open]);

    function step(delta) {
        setViewer(({ items, index }) => ({ items, index: (index + delta + items.length) % items.length }));
    }
    return (
        <div className={open ? 'image-modal is-open' : 'image-modal'} id="image-modal" role="dialog"
            aria-modal="true" aria-label="Expanded project image" aria-hidden={!open}>
            <button className="image-modal-close" type="button" aria-label="Close image viewer" onClick={() => setViewer(null)}>&times;</button>
            <button className="gallery-control modal-prev" type="button" aria-label="Previous project image" onClick={() => step(-1)}>&#10094;</button>
            <img id="image-modal-content" alt="Expanded project image" src={video ? undefined : path}
                style={open ? { display: video ? 'none' : 'block' } : undefined} />
            <video key={video ? path : 'empty'} id="video-modal-content" controls controlsList="nodownload" playsInline
                src={video ? path : undefined} style={open ? { display: video ? 'block' : 'none' } : undefined}
                aria-label="Expanded project video" />
            <button className="gallery-control modal-next" type="button" aria-label="Next project image" onClick={() => step(1)}>&#10095;</button>
        </div>
    );
}
