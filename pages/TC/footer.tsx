import "../../src/index.css"

export default function Footer() {
    return (
        <>
            <footer className="bg-[#f6f7f8] dark:bg-[#101922] border-t border-[#e5e7eb] dark:border-[#374151]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <p className="text-[#101922]/70 dark:text-[#f6f7f8]/70">© 2024 CVByMe. All rights reserved.</p>
                        <div className="flex gap-4 mt-4 md:mt-0">
                            <a className="text-[#101922]/70 dark:text-[#f6f7f8]/70 hover:text-[#137fec] transition-colors" href="#">Điều khoản</a>
                            <a className="text-[#101922]/70 dark:text-[#f6f7f8]/70 hover:text-[#137fec]  transition-colors" href="#">Chính sách</a>
                        </div>
                    </div>
                </div>
            </footer>

        </>
    )
}