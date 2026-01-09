export const LeadForm = () => {
  return (
    <div id="enquiry" className="flex-1">
      <div className="mx-md w-full rounded-2xl border border-border-light bg-amber-50 p-6 shadow-xl">
        <h2 className="text-lg font-semibold text-text-primary">
          Request a call back
        </h2>
        <p className="mt-1 text-xs text-text-secondary sm:text-sm">
          Fill this quick form and our team will connect with you to share all
          details about 2 &amp; 3 BHK apartments at Indraprastha, Ghaziabad.
        </p>

        <form className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-text-primary">
              Full name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full rounded-lg border border-border-light bg-bg-surface px-3 py-3 text-sm text-text-primary outline-none focus:border-accent-primary focus:bg-bg-main focus:ring-2 focus:ring-accent-primary/20"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-text-primary">
                Phone number
              </label>
              <input
                type="tel"
                placeholder="WhatsApp / mobile"
                className="w-full rounded-lg border border-border-light bg-bg-surface px-3 py-3 text-sm text-text-primary outline-none focus:border-accent-primary focus:bg-bg-main focus:ring-2 focus:ring-accent-primary/20"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-text-primary">
                Email (optional)
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-lg border border-border-light bg-bg-surface px-3 py-3 text-sm text-text-primary outline-none focus:border-accent-primary focus:bg-bg-main focus:ring-2 focus:ring-accent-primary/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-text-primary">
                Preferred configuration
              </label>
              <select className="w-full rounded-lg border border-border-light bg-bg-surface px-3 py-3 text-sm text-text-primary outline-none focus:border-accent-primary focus:bg-bg-main focus:ring-2 focus:ring-accent-primary/20">
                <option>2 BHK</option>
                <option>3 BHK</option>
                <option>2 or 3 BHK</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-text-primary">
                Budget range
              </label>
              <select className="w-full rounded-lg border border-border-light bg-bg-surface px-3 py-3 text-sm text-text-primary outline-none focus:border-accent-primary focus:bg-bg-main focus:ring-2 focus:ring-accent-primary/20">
                <option>₹20L – ₹30L</option>
                <option>₹30L – ₹40L</option>
                <option>₹40L+</option>
                <option>Undecided</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 flex w-full items-center justify-center rounded-lg bg-accent-primary px-4 py-3.5 text-sm font-semibold text-bg-main shadow-lg shadow-accent-primary/20 transition hover:bg-accent-primary/90 focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-bg-main"
          >
            Request a call back
          </button>

          <p className="pt-1 text-[11px] leading-snug text-text-secondary">
            Your contact details are safe with us. Our team will only reach out
            regarding YNS Infratech projects in Ghaziabad.
          </p>
        </form>
      </div>
    </div>
  )
}