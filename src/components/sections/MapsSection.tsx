import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map,
  Pin,
  useAdvancedMarkerRef,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Check,
  Copy,
  ExternalLink,
  Loader2,
  MapPin,
  Navigation,
  RefreshCw,
} from 'lucide-react';
import { EVENT_INFO } from '../../config/invitationConfig';
import {
  CrestFlourish,
  GoldDivider,
  OrnamentFrame,
} from '../OrnamentFrame';

interface ResolvedPlace {
  id: string;
  displayName: string;
  formattedAddress: string;
  location: { lat: number; lng: number };
  googleMapsURI: string | null;
}

const MAPS_API_KEY =
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || '';

function isQuotaError(err: unknown): boolean {
  const msg =
    err instanceof Error ? err.message : typeof err === 'string' ? err : '';
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('429') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('QuotaExceededError') ||
    msg.includes('OverQuotaMapError')
  );
}

interface LocationResolverProps {
  query: string;
  onResolved: (place: ResolvedPlace) => void;
  onError: (message: string) => void;
  retryToken: number;
}

/**
 * Resolves the exact official location via Places API (New) Place.searchByText.
 * Never uses hardcoded coordinates or automatic retry loops.
 */
function LocationResolver({
  query,
  onResolved,
  onError,
  retryToken,
}: LocationResolverProps) {
  const placesLib = useMapsLibrary('places');
  const lastFetchedKeyRef = useRef<string | null>(null);
  const onResolvedRef = useRef(onResolved);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onResolvedRef.current = onResolved;
    onErrorRef.current = onError;
  }, [onResolved, onError]);

  useEffect(() => {
    if (!placesLib) return;
    const requestKey = `${query}#${retryToken}`;
    if (lastFetchedKeyRef.current === requestKey) return;
    lastFetchedKeyRef.current = requestKey;

    let cancelled = false;

    const resolvePlace = async () => {
      try {
        const response = await placesLib.Place.searchByText({
          textQuery: query,
          fields: [
            'id',
            'displayName',
            'formattedAddress',
            'location',
            'googleMapsURI',
          ],
          maxResultCount: 1,
          language: 'id',
          region: 'ID',
        });

        if (cancelled) return;
        const firstPlace = response.places?.[0];
        if (!firstPlace?.location) {
          onErrorRef.current(
            'Lokasi pesantren belum dapat dimuat otomatis. Anda tetap dapat membuka lokasi langsung di Google Maps.'
          );
          return;
        }

        const lat = firstPlace.location.lat();
        const lng = firstPlace.location.lng();
        onResolvedRef.current({
          id: firstPlace.id,
          displayName: firstPlace.displayName || 'Pondok Pesantren Assalimiyyah',
          formattedAddress:
            firstPlace.formattedAddress || EVENT_INFO.addressFull,
          location: { lat, lng },
          googleMapsURI: firstPlace.googleMapsURI || null,
        });
      } catch (err: unknown) {
        if (cancelled) return;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onErrorRef.current(
          'Peta interaktif sementara belum dapat dimuat. Silakan gunakan tombol Google Maps di bawah.'
        );
      }
    };

    void resolvePlace();

    return () => {
      cancelled = true;
    };
  }, [placesLib, query, retryToken]);

  return null;
}

function VenueMarker({ place }: { place: ResolvedPlace }) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const handleToggle = useCallback(() => {
    setInfoOpen((prev) => !prev);
  }, []);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={place.location}
        title={place.displayName}
        onClick={handleToggle}
      >
        <Pin
          background="#0C3B28"
          borderColor="#C5A04E"
          glyphColor="#F4E3B2"
          scale={1.25}
        />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={250}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-left">
            <p className="font-display text-base font-bold text-[#0C3B28] leading-snug">
              {place.displayName}
            </p>
            <p className="mt-1 text-xs text-[#3F544A] leading-relaxed">
              {place.formattedAddress}
            </p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function MapsSection() {
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [retryToken, setRetryToken] = useState(0);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const encodedAddress = encodeURIComponent(EVENT_INFO.mapsQuery);
  const directionsUrl = resolvedPlace?.id
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        resolvedPlace.displayName
      )}&destination_place_id=${encodeURIComponent(resolvedPlace.id)}`
    : `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`;

  const openMapsUrl =
    resolvedPlace?.googleMapsURI ||
    `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;

  const embedFallbackUrl = MAPS_API_KEY
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(
        MAPS_API_KEY
      )}&q=${encodedAddress}&language=id&region=ID`
    : null;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(EVENT_INFO.addressFull);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleResolved = useCallback((place: ResolvedPlace) => {
    setLoadError(null);
    setResolvedPlace(place);
  }, []);

  const handleError = useCallback((message: string) => {
    setLoadError(message);
  }, []);

  const handleRetry = () => {
    setLoadError(null);
    setResolvedPlace(null);
    setRetryToken((prev) => prev + 1);
  };

  return (
    <OrnamentFrame pageKey="maps">
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
        <div className="anim-rise-1 mb-2">
          <CrestFlourish />
        </div>

        <p className="anim-rise-1 text-xs font-semibold tracking-[0.22em] text-[#9C7830]">
          LOKASI ACARA
        </p>
        <h2 className="anim-rise-1 mt-1.5 font-display text-3xl sm:text-4xl font-bold text-[#0C3B28]">
          Peta Lokasi Pesantren
        </h2>

        <GoldDivider className="anim-rise-2 my-4 sm:my-5" />

        <p className="anim-rise-2 text-sm sm:text-[15px] text-[#23382F] max-w-xl leading-relaxed mb-5">
          {EVENT_INFO.addressFull}
        </p>

        {/* Integrated Google Maps Container (explicit height to avoid CF2 collapse) */}
        <div className="anim-rise-3 w-full h-[320px] sm:h-[380px] rounded-2xl overflow-hidden border border-[#C5A04E]/65 bg-[#FAF8F3] shadow-[0_14px_34px_-18px_rgba(12,59,40,0.3)] relative">
          {MAPS_API_KEY ? (
            <APIProvider
              apiKey={MAPS_API_KEY}
              libraries={['places', 'marker']}
              language="id"
              region="ID"
            >
              <LocationResolver
                query={EVENT_INFO.mapsQuery}
                onResolved={handleResolved}
                onError={handleError}
                retryToken={retryToken}
              />

              {resolvedPlace ? (
                <Map
                  mapId="DEMO_MAP_ID"
                  defaultCenter={resolvedPlace.location}
                  defaultZoom={16}
                  gestureHandling="cooperative"
                  mapTypeControl={false}
                  streetViewControl={false}
                  fullscreenControl={true}
                  internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                  className="w-full h-full"
                >
                  <VenueMarker place={resolvedPlace} />
                </Map>
              ) : loadError ? (
                embedFallbackUrl ? (
                  <iframe
                    title="Peta Lokasi Pondok Pesantren Assalimiyyah"
                    src={embedFallbackUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                    <MapPin className="w-10 h-10 text-[#0C3B28]/70 mb-3" />
                    <p className="text-sm text-[#23382F] max-w-md mb-4">
                      {loadError}
                    </p>
                    <button
                      type="button"
                      onClick={handleRetry}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#0C3B28]/30 text-sm font-medium text-[#0C3B28] hover:bg-[#0C3B28] hover:text-white transition-colors"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>Muat Ulang Peta</span>
                    </button>
                  </div>
                )
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-3">
                  <Loader2 className="w-7 h-7 text-[#0C3B28] animate-spin" />
                  <p className="text-sm text-[#3F544A]">
                    Memuat titik lokasi resmi Pondok Pesantren Assalimiyyah...
                  </p>
                </div>
              )}
            </APIProvider>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-[#0C3B28]/10 text-[#0C3B28] flex items-center justify-center mb-3">
                <MapPin className="w-6 h-6" />
              </div>
              <p className="font-display text-xl font-bold text-[#0C3B28]">
                Pondok Pesantren Assalimiyyah
              </p>
              <p className="mt-1.5 text-sm text-[#3F544A] max-w-md">
                Silakan buka peta interaktif melalui tombol petunjuk arah atau
                Google Maps di bawah ini.
              </p>
            </div>
          )}
        </div>

        {/* Venue & Action Buttons */}
        <div className="anim-rise-4 mt-6 w-full flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full bg-[#0C3B28] text-white text-sm font-semibold border border-[#C5A04E]/80 hover:bg-[#14543A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A04E] whitespace-nowrap"
          >
            <Navigation className="w-4 h-4 text-[#E2C98A]" />
            <span>Petunjuk Ke Lokasi</span>
          </a>

          <a
            href={openMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full bg-white text-[#0C3B28] text-sm font-semibold border border-[#0C3B28]/30 hover:border-[#0C3B28] hover:bg-[#FAF8F3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A04E] whitespace-nowrap"
          >
            <ExternalLink className="w-4 h-4 text-[#9C7830]" />
            <span>Buka Google Maps</span>
          </a>

          <button
            type="button"
            onClick={handleCopyAddress}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full bg-[#FAF8F3] text-[#0C3B28] text-sm font-medium border border-[#C5A04E]/55 hover:bg-[#F1ECE0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A04E] whitespace-nowrap cursor-pointer"
          >
            {copiedAddress ? (
              <>
                <Check className="w-4 h-4 text-[#0C3B28]" />
                <span>Alamat Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#9C7830]" />
                <span>Salin Alamat</span>
              </>
            )}
          </button>
        </div>
      </div>
    </OrnamentFrame>
  );
}
