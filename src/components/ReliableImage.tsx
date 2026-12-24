import React, { useEffect, useRef, useState } from 'react';

type LoadStage = 'primary' | 'fallback' | 'retry' | 'remote' | 'failed';

export interface ResponsiveSource {
  media: string;
  webpSrc?: string;
  fallbackSrc: string;
  width?: number;
  height?: number;
}

interface ReliableImageProps {
  src: string;
  webpSrc?: string;
  remoteFallbackSrc?: string;
  responsiveSources?: ResponsiveSource[];
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  pictureClassName?: string;
  priority?: boolean;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fallbackNode?: React.ReactNode;
}

function appendRetryParam(url: string, attempt: number): string {
  if (url.startsWith('data:') || url.startsWith('blob:')) return url;
  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}img_retry=${attempt}`;
}

export const ReliableImage: React.FC<ReliableImageProps> = ({
  src,
  webpSrc,
  remoteFallbackSrc,
  responsiveSources,
  alt,
  width,
  height,
  className = '',
  pictureClassName = 'block',
  priority = false,
  loading,
  decoding,
  fallbackNode,
}) => {
  const [stage, setStage] = useState<LoadStage>('primary');
  const imgRef = useRef<HTMLImageElement | null>(null);
  const retryTimerRef = useRef<number | null>(null);

  // Reset recovery state whenever the underlying image prop changes
  useEffect(() => {
    setStage('primary');
    return () => {
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
        retryTimerRef.current = null;
      }
    };
  }, [src, webpSrc, remoteFallbackSrc]);

  const advanceStage = () => {
    setStage((prev) => {
      if (prev === 'primary') {
        // If we had a WebP or responsive source, first fall back directly to standard JPEG/PNG
        if (webpSrc || (responsiveSources && responsiveSources.length > 0)) {
          return 'fallback';
        }
        return 'retry';
      }
      if (prev === 'fallback') {
        return 'retry';
      }
      if (prev === 'retry') {
        return remoteFallbackSrc && remoteFallbackSrc !== src ? 'remote' : 'failed';
      }
      return 'failed';
    });
  };

  // Detect images that already errored before React attached onError (SSR/hydration/early mount race)
  useEffect(() => {
    const img = imgRef.current;
    if (!img || stage === 'failed') return;

    if (img.complete && img.naturalWidth === 0) {
      retryTimerRef.current = window.setTimeout(() => {
        if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth === 0) {
          advanceStage();
        }
      }, 250);
    }

    return () => {
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
        retryTimerRef.current = null;
      }
    };
  }, [stage, src]);

  const handleError = () => {
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
    }
    // Brief controlled backoff only before cache-busted retry to avoid tight failure loops
    if (stage === 'fallback') {
      retryTimerRef.current = window.setTimeout(advanceStage, 350);
    } else {
      advanceStage();
    }
  };

  if (stage === 'failed') {
    if (fallbackNode) {
      return <>{fallbackNode}</>;
    }
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-slate-900/90 text-slate-400 text-xs font-semibold text-center p-3 ${className}`}
      >
        <span>{alt}</span>
      </div>
    );
  }

  const effectiveLoading: 'eager' | 'lazy' = loading ?? (priority ? 'eager' : 'lazy');
  const effectiveDecoding: 'sync' | 'async' | 'auto' = decoding ?? (priority ? 'sync' : 'async');
  const fetchPriority = priority ? 'high' : 'auto';

  const currentSrc =
    stage === 'retry'
      ? appendRetryParam(src, 1)
      : stage === 'remote' && remoteFallbackSrc
        ? remoteFallbackSrc
        : src;

  const hasResponsive = Boolean(responsiveSources && responsiveSources.length > 0);
  const usePicture =
    (stage === 'primary' && (Boolean(webpSrc) || hasResponsive)) ||
    (stage === 'fallback' && hasResponsive);

  const imgElement = (
    <img
      ref={imgRef}
      src={currentSrc}
      alt={alt}
      width={width}
      height={height}
      loading={effectiveLoading}
      decoding={effectiveDecoding}
      fetchPriority={fetchPriority}
      onError={handleError}
      className={className}
      referrerPolicy={stage === 'remote' ? 'no-referrer' : undefined}
    />
  );

  if (!usePicture) {
    return imgElement;
  }

  return (
    <picture className={pictureClassName}>
      {responsiveSources?.map((source, idx) => (
        <React.Fragment key={`${source.media}-${idx}`}>
          {stage === 'primary' && source.webpSrc && (
            <source
              media={source.media}
              srcSet={source.webpSrc}
              type="image/webp"
              width={source.width}
              height={source.height}
            />
          )}
          <source
            media={source.media}
            srcSet={source.fallbackSrc}
            width={source.width}
            height={source.height}
          />
        </React.Fragment>
      ))}
      {stage === 'primary' && webpSrc && <source srcSet={webpSrc} type="image/webp" />}
      {imgElement}
    </picture>
  );
};
