import "../../src/index.css"

export default function Footer() {
    return (
        <>
            <footer className="bg-background-light dark:bg-background-dark border-t border-subtle-light dark:border-subtle-dark">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <p className="text-foreground-light/70 dark:text-foreground-dark/70">© 2024 CVByMe. All rights reserved.</p>
                        <div className="flex gap-4 mt-4 md:mt-0">
                            <a className="text-foreground-light/70 dark:text-foreground-dark/70 hover:text-primary transition-colors" href="#">Điều khoản</a>
                            <a className="text-foreground-light/70 dark:text-foreground-dark/70 hover:text-primary transition-colors" href="#">Chính sách</a>
                        </div>
                    </div>
                </div>
            </footer>

        </>
    )
}