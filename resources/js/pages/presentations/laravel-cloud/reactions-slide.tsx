import type { SlideProps } from './slides';

export default function ReactionsSlide({ reactionsUrl }: SlideProps) {
    const barcodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=360x360&margin=16&data=${encodeURIComponent(reactionsUrl)}`;

    return (
        <div className="flex h-full flex-col items-center justify-center text-center">
            <h2 className="text-5xl font-bold text-neutral-950">Scan me!</h2>
            <div className="mt-10 rounded-3xl bg-white p-6 shadow-2xl">
                <img
                    src={barcodeUrl}
                    alt={`Barcode for ${reactionsUrl}`}
                    className="h-80 w-80"
                />
            </div>
        </div>
    );
}
