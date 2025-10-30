import "../src/index.css"
export default function Home() {
    return (
        <>
            <h1>hello</h1>


            <header className="bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        <div className="flex items-center gap-4">
                            <a className="flex items-center gap-2 text-primary" href="#">
                                <svg className="h-8 w-8" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M8.57829 8.57829C5.52816 11.6284 3.451 15.5145 2.60947 19.7452C1.76794 23.9758 2.19984 28.361 3.85056 32.3462C5.50128 36.3314 8.29667 39.7376 11.8832 42.134C15.4698 44.5305 19.6865 45.8096 24 45.8096C28.3135 45.8096 32.5302 44.5305 36.1168 42.134C39.7033 39.7375 42.4987 36.3314 44.1494 32.3462C45.8002 28.361 46.2321 23.9758 45.3905 19.7452C44.549 15.5145 42.4718 11.6284 39.4217 8.57829L24 24L8.57829 8.57829Z" fill="currentColor"></path>
                                </svg>
                                <h1 className="text-2xl font-bold text-foreground-light dark:text-foreground-dark">CVByMe</h1>
                            </a>
                        </div>
                        <nav className="hidden md:flex items-center gap-8 text-lg">
                            <a className="font-medium hover:text-primary transition-colors" href="#">Trang chủ</a>
                            <a className="font-medium hover:text-primary transition-colors" href="#">Mẫu CV</a>
                            <a className="font-medium hover:text-primary transition-colors" href="#">Giới thiệu</a>
                            <a className="font-medium hover:text-primary transition-colors" href="#">Liên hệ</a>
                        </nav>
                        <div className="flex items-center gap-4">
                            <button className="flex items-center justify-center w-10 h-10 rounded-full text-foreground-light dark:text-foreground-dark hover:bg-subtle-light dark:hover:bg-subtle-dark transition-colors">
                                <span className="material-symbols-outlined">
                                    person
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

        </>
    )
}