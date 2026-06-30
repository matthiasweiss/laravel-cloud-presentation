export default function Title() {
    return (
        <div className="relative flex h-full flex-col items-center justify-center text-center">
            <h1 className="flex items-center justify-center gap-5 text-6xl font-bold tracking-tight text-neutral-950">
                <svg
                    aria-hidden="true"
                    viewBox="0 0 21 21"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-16 w-16 shrink-0 fill-current"
                >
                    <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M20 13.5029L13.334 20.1699H0V6.83691L6.66602 0.169922H20V13.5029ZM6.66602 5.50488H14.666V13.5049H16V4.16992H6.66602V5.50488ZM6.66602 13.5029H13.332V6.83691H6.66602V13.5029ZM6.66602 2.83594H17.332V13.5029H18.666V1.50195H6.66602V2.83594Z"
                    />
                </svg>
                <span>Laravel Cloud for Small Teams</span>
            </h1>
            <p className="mt-6 text-3xl text-neutral-500">
                A practical look from a solo developer
            </p>
            <p className="absolute bottom-10 left-12 text-xl text-neutral-500">
                Matthias Weiß
            </p>
        </div>
    );
}
