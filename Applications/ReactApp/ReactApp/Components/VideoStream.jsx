import React, { useRef, useEffect, useState, useCallback } from 'react';
import Hls from 'hls.js';
import { useUser } from '../Context.jsx';

function VideoStream({ streamUrl, onError }) {
    const videoRef = useRef(null);
    const [isLoading, setIsLoading] = useState(true);
    const { user } = useUser();

    const handleCanPlay = useCallback(() => {
        setIsLoading(false);
        if (videoRef.current) {
            videoRef.current.play().catch(playError => {
                console.warn("Autoplay was prevented:", playError);
            });
        }
    }, []);

    const handleError = useCallback((e) => {
        setIsLoading(false);
        const videoElement = videoRef.current;
        let errorMessage = "An unknown error occurred during video playback.";
        if (videoElement && videoElement.error) {
            switch (videoElement.error.code) {
                case videoElement.error.MEDIA_ERR_ABORTED:
                    errorMessage = "Video playback aborted by user.";
                    break;
                case videoElement.error.MEDIA_ERR_NETWORK:
                    errorMessage = "A network error prevented video download.";
                    break;
                case videoElement.error.MEDIA_ERR_DECODE:
                    errorMessage = "The video could not be decoded or is corrupted.";
                    break;
                case videoElement.error.MEDIA_ERR_SRC_NOT_SUPPORTED:
                    errorMessage = "The video format is not supported or the source is invalid.";
                    break;
                default:
                    errorMessage = `Media error code: ${videoElement.error.code}`;
            }
        }
        onError(errorMessage);
        console.error("Video element error:", e);
    }, [onError]);

    useEffect(() => {
        const videoElement = videoRef.current;
        let hlsInstance;

        if (!videoElement) {
            onError("Video element not found.");
            setIsLoading(false);
            return;
        }
        videoElement.removeEventListener('canplay', handleCanPlay);
        videoElement.removeEventListener('error', handleError);
        videoElement.addEventListener('canplay', handleCanPlay);
        videoElement.addEventListener('error', handleError);
        if (user?.access_token) {
            setIsLoading(true);

            if (Hls.isSupported()) {
                if (videoElement.hlsInstance) {
                    videoElement.hlsInstance.destroy();
                    videoElement.hlsInstance = null;
                }

                hlsInstance = new Hls({
                    xhrSetup: function (xhr, url) {
                        xhr.setRequestHeader('Authorization', `Bearer ${user.access_token}`);
                    }
                });

                hlsInstance.loadSource(streamUrl);
                hlsInstance.attachMedia(videoElement);
                videoElement.hlsInstance = hlsInstance;

                hlsInstance.on(Hls.Events.MANIFEST_PARSED, () => {
                    console.log("HLS Manifest Parsed. Stream ready for playback.");
                    setIsLoading(false);
                });

                hlsInstance.on(Hls.Events.ERROR, (event, data) => {
                    setIsLoading(false);
                    let hlsErrorMessage = `HLS.js error: ${data.details}`;
                    console.error("HLS.js event error:", event, data);

                    if (data.type === Hls.ErrorTypes.NETWORK_ERROR && data.response && data.response.code === 401) {
                        videoElement.hlsInstance.destroy();
                        videoElement.hlsInstance = null;
                        onError("Authentication failed (401). Please ensure your token is valid."); // More specific error
                    } else if (data.fatal) {
                        switch (data.type) {
                            case Hls.ErrorTypes.NETWORK_ERROR:
                                hlsErrorMessage += " (Network error, attempting to recover...)";
                                hlsInstance.recoverMediaError();
                                break;
                            case Hls.ErrorTypes.MEDIA_ERROR:
                                hlsErrorMessage += " (Media error, attempting to recover...)";
                                hlsInstance.recoverMediaError();
                                break;
                            default:
                                hlsInstance.destroy();
                                hlsErrorMessage += " (Fatal error, HLS.js destroyed.)";
                                break;
                        }
                    }
                    onError(hlsErrorMessage);
                });

            } else if (videoElement.canPlayType('application/vnd.apple.mpegurl')) {
                videoElement.src = streamUrl;
                videoElement.load();
                setIsLoading(false);
                onError("Native HLS playback. If auth is needed, ensure stream supports it without custom headers.");
            } else {
                setIsLoading(false);
                onError("Your browser does not support the required video playback technologies (HLS or MP4).");
            }
        } else {
            console.warn("Authentication token not available. Stream will not load.");
            setIsLoading(false);
            onError("Authentication required to view stream. Please log in.");
        }

        return () => {
            videoElement.removeEventListener('canplay', handleCanPlay);
            videoElement.removeEventListener('error', handleError);

            if (videoElement.hlsInstance) {
                console.log("Cleaning up HLS instance on unmount/re-render cleanup.");
                videoElement.hlsInstance.destroy();
                videoElement.hlsInstance = null;
            }
        };
    }, [user.access_token, streamUrl, onError, handleCanPlay, handleError]); // user.access_token is the key dependency

    return (
        <>
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900 bg-opacity-75 text-white text-lg z-10">
                    <svg className="animate-spin h-8 w-8 mr-3 text-white" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Loading camera stream...
                </div>
            )}

            <video
                style={{ width: '100%', height: '100%' }}
                ref={videoRef}
                controls
                autoPlay
                muted
                playsInline
                className="object-contain bg-black"
                poster="https://placehold.co/640x360/2d3748/edf2f7?text=Loading+Camera+Feed"
            >
                Your browser does not support the video tag.
            </video>
        </>
    );
}

export default VideoStream;