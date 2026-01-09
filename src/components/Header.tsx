export const Header = () => {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-border-light bg-bg-main/95 backdrop-blur-md">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6 lg:px-8">
                <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-primary text-xs font-semibold tracking-tight text-bg-main">
                        YNS
                    </div>
                    <div>
                        <p className="text-sm font-semibold leading-tight">YNS Infratech</p>
                        <p className="text-[11px] text-text-secondary leading-tight">
                            Indraprastha, Ghaziabad
                        </p>
                    </div>
                </div>

                <div className="hidden items-center gap-6 text-sm md:flex">
                    <a href="#highlights" className="text-text-secondary hover:text-text-primary">
                        Highlights
                    </a>
                    <a href="#gallery" className="text-text-secondary hover:text-text-primary">
                        Gallery
                    </a>
                    <a href="#amenities" className="text-text-secondary hover:text-text-primary">
                        Amenities
                    </a>
                </div>

                <a
                    href="#enquiry"
                    className="rounded-full bg-accent-primary px-3 py-2 text-xs font-medium text-bg-main shadow-sm hover:bg-accent-primary/90 md:px-4 md:text-sm"
                >
                    Request call back
                </a>
            </nav>
        </header>
    )
}