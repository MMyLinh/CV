// import ".././src/index.css"
import "../../src/index.css"
export default function Home() {
    return (
        <>
            <main className="grow">
                <section className="pt-12 md:pt-16 pb-12 md:pb-16">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground-light dark:text-foreground-dark">Chọn mẫu CV phù hợp với bạn</h2>
                        <p className="mt-4 text-lg text-foreground-light/70 dark:text-foreground-dark/70 max-w-2xl mx-auto">Khám phá bộ sưu tập các mẫu CV được thiết kế chuyên nghiệp của chúng tôi để tạo ấn tượng mạnh mẽ.</p>
                        <div className="mt-8">
                            <a className="bg-blue-500 text-white font-bold py-4 px-8 rounded-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 inline-block" href="#">Tạo CV ngay</a>
                        </div>
                    </div>
                </section>
                <section className="pb-16 md:pb-24">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            <div className="group relative flex flex-col bg-background-light dark:bg-background-dark shadow-md rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-subtle-light dark:border-subtle-dark">
                                <div className="relative">
                                    <img alt="Mẫu CV 1" className="w-full aspect-[3/4] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuArtrUsGXvH5hqT7b8mxKD6c6Q7OuJIjYnLW_lwLInQ_zyXGhK52-pncVCvFYKwWMqxPEFFS-KSA2AfbA5kMATmyRD1WmkofSosgONpflDA7IdMXlw234nc59-SBw4mTWccECBfD0HP41tBx2sJjunBl4Lu2EvrslA69UZYf5q59EHvzDBhPY5jy94y53NyKVCbKHlGqNCAwVm-MwmLOax_BAWtDbO6qfmB4p0PFjsPJNpCxMlWZSfFaQ3dbtgDXn1AGPR5qUhbBUs" />
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <button className="bg-primary text-white font-bold py-2 px-4 rounded-lg">Xem trước</button>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-foreground-light dark:text-foreground-dark">Mẫu CV Chuyên Nghiệp</h3>
                                    <p className="mt-2 text-foreground-light/70 dark:text-foreground-dark/70">Thiết kế tối giản và hiện đại, phù hợp cho mọi ngành nghề.</p>
                                </div>
                            </div>
                            <div className="group relative flex flex-col bg-background-light dark:bg-background-dark shadow-md rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-subtle-light dark:border-subtle-dark">
                                <div className="relative">
                                    <img alt="Mẫu CV 2" className="w-full aspect-[3/4] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDTIhax_TzRS8wOsJodsT5ogwApujN0-_tYG8NPt6zGirBVByqLaKynI90vXhgp8lJu8gMTlzyOdR8TEWl89oIjmZPD3F6mLNy-1kv4UyGZj6C5Iz7TT9CmY3YytINvAB8lkvEFeXEkQRZBs-LdTXuRhvNr0lt9r-iJYGEQeCFJSCfjIwpEdfrWn79v5gSn5vX3VXz5qeiudo39sf5xQGCQ885_Elw71bZpoFDR3un9gZvUgRLhkpiZkyHZ9q83ZmdUG_CoJZqDRw" />
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <button className="bg-primary text-white font-bold py-2 px-4 rounded-lg">Xem trước</button>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-foreground-light dark:text-foreground-dark">Mẫu CV Sáng Tạo</h3>
                                    <p className="mt-2 text-foreground-light/70 dark:text-foreground-dark/70">Dành cho các ngành yêu cầu sự sáng tạo như thiết kế, marketing.</p>
                                </div>
                            </div>
                            <div className="group relative flex flex-col bg-background-light dark:bg-background-dark shadow-md rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-subtle-light dark:border-subtle-dark">
                                <div className="relative">
                                    <img alt="Mẫu CV 3" className="w-full aspect-[3/4] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLRMEEYQIpTFYy8qCx7y8edHSNMoA-XBsOMTUMGb3P3Lg2nvwmtCwkmpym_fYRqSaytFsAk87uCktM60tRnYWTqv5eQAT8WKcAUmSLeojDfzdI-1ws1nzkANwWxfYBEQhJThHm-WiGds-GaGfRL8gYg1mxyExQSlWDlPHJDBr5TIWdD6PBE2LPPJYHeQbdT0fXvvF_vZj8gMEAltX1trq2HOT5sofShXC6k4vi1kXFjTUgGpMLMVrU4EOL1xaIkR5ithM1wT8uz_E" />
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <button className="bg-primary text-white font-bold py-2 px-4 rounded-lg">Xem trước</button>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-foreground-light dark:text-foreground-dark">Mẫu CV Học Thuật</h3>
                                    <p className="mt-2 text-foreground-light/70 dark:text-foreground-dark/70">Lý tưởng cho các nhà nghiên cứu, giảng viên và sinh viên.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

        </>
    )
}