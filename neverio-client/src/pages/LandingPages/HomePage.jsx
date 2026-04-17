import Button from '../../components/Button';
import banner from '../../assets/img/nu_bulldogex_banner.jpg';

const HomePage = () => {
    return (
        <div className="flex w-full flex-col gap-6">
            <section className="relative min-h-[28rem] overflow-hidden border-y-2 border-zinc-900 bg-zinc-900 px-4 py-10 sm:px-6 lg:px-8">
                <img
                    src={banner}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-zinc-900/45" />

                <div className="relative z-10 flex min-h-[22rem] items-start justify-end text-right sm:min-h-[24rem]">
                    <div className="max-w-xl">
                        <p className="mb-3 text-[11px] font-semibold font-poppins uppercase tracking-[0.28em] text-zinc-200">
                            Campus Marketplace
                        </p>
                        <h1 className="text-3xl font-bold font-libre-baskerville leading-tight text-zinc-50 sm:text-4xl">
                            Welcome to BulldogEx Shop
                        </h1>
                        <p className="mt-4 text-sm leading-7 font-poppins text-zinc-100 sm:text-base">
                            Explore campus uniforms, student essentials, and school merch in one
                            quick storefront.
                        </p>
                        <div className="mt-6 flex flex-wrap justify-end gap-3">
                            <Button to="/products">
                                Shop Now
                            </Button>
                            <Button to="/about" variant="primary">
                                About Store
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                <div className="mb-6">
                    <p className="text-[11px] font-semibold font-poppins uppercase tracking-[0.28em] text-zinc-500">
                        Store Overview
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold font-poppins text-zinc-900">Quick shopping blocks</h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-3xl border-2 border-zinc-900 bg-[#FFA400] p-5">
                        <p className="text-2xl font-bold text-zinc-900">08</p>
                        <p className="mt-2 text-[11px] font-semibold font-poppins uppercase tracking-[0.24em] text-zinc-900">
                            Products
                        </p>
                    </div>
                    <div className="rounded-3xl border-2 border-zinc-900 bg-[#FFA400] p-5">
                        <p className="text-2xl font-bold text-zinc-900">06</p>
                        <p className="mt-2 text-[11px] font-semibold font-poppins uppercase tracking-[0.24em] text-zinc-900">
                            Categories
                        </p>
                    </div>
                    <div className="rounded-3xl border-2 border-zinc-900 bg-[#FFA400] p-5">
                        <p className="text-2xl font-bold text-zinc-900">24</p>
                        <p className="mt-2 text-[11px] font-semibold font-poppins uppercase tracking-[0.24em] text-zinc-900">
                            Orders
                        </p>
                    </div>
                    <div className="rounded-3xl border-2 border-zinc-900 bg-[#FFA400] p-5">
                        <p className="text-2xl font-bold text-zinc-900">03</p>
                        <p className="mt-2 text-[11px] font-semibold font-poppins uppercase tracking-[0.24em] text-zinc-900">
                            Pickup Slots
                        </p>
                    </div>
                </div>
            </section>

            <section className="border-y-2 border-zinc-900 bg-[#1B4264] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                <div className="mb-6">
                    <p className="text-[11px] font-semibold font-poppins uppercase tracking-[0.28em] text-zinc-100">
                        Shop Sections
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold font-poppins text-zinc-50">Simple store cards</h2>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
                        <div className="mb-4 flex aspect-4/3 items-center justify-center overflow-hidden rounded-[1.25rem] bg-blue-200 border-2 border-blue-900">
                            <img
                                src="https://down-ph.img.susercontent.com/file/ph-11134207-7qul5-lhd2xmdy9drab0"
                                alt="" 
                                className="h-full w-full object-cover"
                            />
                        </div>
                        <h3 className="mt-4 text-lg font-semibold font-poppins text-zinc-900">Daily Essentials</h3>
                        <p className="mt-3 text-sm leading-6 text-zinc-600 font-poppins">
                            Bags, tumblers, lanyards, and items used every school day.
                        </p>
                        <Button to="/products" className="mt-4" variant="primary">View Products</Button>
                    </article>

                    <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
                        <div className="mb-4 flex aspect-4/3 items-center justify-center overflow-hidden rounded-[1.25rem] bg-blue-200 border-2 border-blue-900">
                            <img
                                src="https://scontent.fmnl9-4.fna.fbcdn.net/v/t1.6435-9/118047924_318499152924898_8090443223737969324_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeE5oJmfoUegic1j-73YTjSAwZLEjGtQf5LBksSMa1B_kg-RVFLRchA5N53U-Z1CyKur_IEu1MIDwJGTzZ3DTi2m&_nc_ohc=_wf5pAvnDisQ7kNvwFBxpjA&_nc_oc=Adois7yId41YsL2pZdNhv1YddYPhsIqTyieYl-PJx6UcFaU3e6t35Sr1puMjeQbserM&_nc_zt=23&_nc_ht=scontent.fmnl9-4.fna&_nc_gid=cVtLijNVbgvMl-LuSjNijQ&_nc_ss=7a3a8&oh=00_Af0Ils_RuP6y4skgDUxSpXlFro7y5J-hGcbTcnYgKGCy5Q&oe=6A0A1245"
                                alt="" 
                                className="h-full w-full object-cover"
                            />
                        </div>
                        <h3 className="mt-4 text-lg font-semibold font-poppins text-zinc-900">Study Supplies</h3>
                        <p className="mt-3 text-sm leading-6 text-zinc-600 font-poppins">
                            Notes, desk tools, and study kits for class and review weeks.
                        </p>
                        <Button to="/products" className="mt-4" variant="primary">Shop Supplies</Button>
                    </article>

                    <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
                        <div className="mb-4 flex aspect-4/3 items-center justify-center overflow-hidden rounded-[1.25rem] bg-blue-200 border-2 border-blue-900">
                            <img
                                src="https://scontent.fmnl9-7.fna.fbcdn.net/v/t39.30808-6/472333798_1331029615005175_4497969126398793883_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeFG21fYWlLrQbWGbKEJlrU9-vDpcsBQ7pX68OlywFDulV0Na9Z49ssCXK6F2WJELkR2Jn50jialeWPMG6KLTljM&_nc_ohc=zfb4nxfVFcwQ7kNvwFXa-YE&_nc_oc=AdpBj7dZuPzOdWUviFF3I59psptSjavY2g_Llb4Bpuaq6cHYf7YMuvUG7ftewPYRkFc&_nc_zt=23&_nc_ht=scontent.fmnl9-7.fna&_nc_gid=_qU3Tlkh0Giajc1r-6ZbPg&_nc_ss=7a3a8&oh=00_Af1NguRPtf2hyDJvKDJPkBuDnH3JNH-grpA7RnGO0E5iyg&oe=69E87C23"
                                alt="" 
                                className="h-full w-full object-cover"
                            />
                        </div>
                        <h3 className="mt-4 text-lg font-semibold font-poppins text-zinc-900">Campus Apparel</h3>
                        <p className="mt-3 text-sm leading-6 text-zinc-600 font-poppins">
                            Comfortable pieces for class days, commute days, and weekends.
                        </p>
                        <Button to="/products" className="mt-4" variant="primary">
                            View Apparel
                        </Button>
                    </article>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
