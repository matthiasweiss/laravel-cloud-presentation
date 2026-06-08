export default function Slide2Why() {
    return (
        <div className="flex h-full flex-col items-center justify-center text-center">
            <h2 className="text-4xl font-bold text-white">Why Laravel Cloud?</h2>
            <div className="mt-10 grid max-w-2xl gap-6 text-left">
                <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-6">
                    <h3 className="text-lg font-semibold text-white">Zero-Config Deployments</h3>
                    <p className="mt-1 text-sm text-neutral-400">Push your code and let Cloud handle the rest.</p>
                </div>
                <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-6">
                    <h3 className="text-lg font-semibold text-white">Native Laravel Integration</h3>
                    <p className="mt-1 text-sm text-neutral-400">Built by the same team that builds Laravel — first-class support for every feature.</p>
                </div>
                <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-6">
                    <h3 className="text-lg font-semibold text-white">Serverless Scale</h3>
                    <p className="mt-1 text-sm text-neutral-400">Automatically scales with your traffic. Pay only for what you use.</p>
                </div>
            </div>
        </div>
    );
}