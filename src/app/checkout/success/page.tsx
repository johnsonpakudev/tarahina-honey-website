import Link from "next/link";

type SuccessPageProps = {
  searchParams: Promise<{ session_id?: string }>;
};

export default async function CheckoutSuccessPage({
  searchParams,
}: SuccessPageProps) {
  const params = await searchParams;
  const sessionId = params.session_id;

  return (
    <main className="flex min-h-[100svh] items-center justify-center bg-obsidian px-5 py-24">
      <div className="mx-auto max-w-lg text-center">
        <p className="text-[11px] tracking-[0.22em] text-gold uppercase">
          Reservation confirmed
        </p>
        <h1 className="mt-4 font-serif text-4xl font-light text-ivory sm:text-5xl">
          Thank you
        </h1>
        <p className="mt-5 text-sm leading-relaxed font-light text-muted sm:text-base">
          Your Tarahina Honey reserve is secured. A confirmation email from
          Stripe will follow shortly with tracking once the bottle ships in
          presentation packaging.
        </p>
        {sessionId ? (
          <p className="mt-4 text-[10px] tracking-[0.14em] text-muted/70 uppercase">
            Reference · {sessionId.slice(0, 18)}…
          </p>
        ) : null}
        <Link
          href="/"
          className="mt-10 inline-block border border-gold px-8 py-3.5 text-[11px] font-medium tracking-[0.22em] text-ivory uppercase transition-colors hover:bg-gold hover:text-obsidian"
        >
          Return to ABYSSAL
        </Link>
      </div>
    </main>
  );
}
