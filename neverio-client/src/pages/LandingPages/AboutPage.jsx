import Button from '../../components/Button';

const AboutPage = () => {
  return (
    <div className="flex w-full flex-col gap-6">
      <section className="border-y-2 border-zinc-900 bg-[#1B4264] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="rounded-3xl border-2 border-dashed border-zinc-300 bg-zinc-100 p-6">
            <div className="flex min-h-72 items-center justify-center rounded-[1.25rem] bg-zinc-200">
              <img 
                src="https://scontent.fmnl9-1.fna.fbcdn.net/v/t39.30808-6/494641867_9603354093082392_7975298448470672855_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=689c2a&_nc_eui2=AeEnHk-R-jEb7H1motd2RaJRx_SfGTA3vp_H9J8ZMDe-n4PZVMT_9vG4poFlJuURr3wHpxfmMFHXZZRs9S6dVyYN&_nc_ohc=H-F80krDaT8Q7kNvwFaohSY&_nc_oc=Adr_l0kpVH5y3Yfw5ktQr5HYjEurH2wmqOkVxoRU4j7Oi4CNmnlyCgJCyGFyHGo1WpQ&_nc_zt=23&_nc_ht=scontent.fmnl9-1.fna&_nc_gid=lv4VuS_uF18DVyIMJlslEg&_nc_ss=7a3a8&oh=00_Af1PRaQy_4JzdTcvNjOILezwrFLVEp-mRefIfveRvLtpZw&oe=69E885A9"
                alt="BulldogEx" 
                className="h-full w-full object-cover" 
                />
            </div>
          </div>

          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] font-poppins text-zinc-200">
              About Store
            </p>
            <h1 className="max-w-xl text-3xl font-bold leading-tight font-libre-baskerville text-zinc-50 sm:text-4xl">
              A campus shop focused on useful products and simple ordering.
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-7 font-poppins text-zinc-100 sm:text-base">
              BulldogEx Shop keeps the low-fidelity layout system while presenting clear
              product categories, quick actions, and straightforward store information.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/" variant="primary">
                Back Home
              </Button>
              <Button to="/products">Open Products</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6">
          <p className="text-[11px] font-semibold font-poppins uppercase tracking-[0.28em] text-zinc-500">
            Store Overview
          </p>
          <h2 className="mt-2 text-2xl font-semibold font-poppins text-zinc-900">Quick store blocks</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border-2 border-zinc-900 bg-[#FFA400] p-5">
            <p className="text-2xl font-bold text-zinc-900">08</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-900">
              Items
            </p>
          </div>
          <div className="rounded-3xl border-2 border-zinc-900 bg-[#FFA400] p-5">
            <p className="text-2xl font-bold text-zinc-900">06</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-900">
              Categories
            </p>
          </div>
          <div className="rounded-3xl border-2 border-zinc-900 bg-[#FFA400] p-5">
            <p className="text-2xl font-bold text-zinc-900">03</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-900">
              Pickup Slots
            </p>
          </div>
          <div className="rounded-3xl border-2 border-zinc-900 bg-[#FFA400] p-5">
            <p className="text-2xl font-bold text-zinc-900">24</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-900">
              Orders
            </p>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-zinc-900 bg-[#1B4264] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-[11px] font-semibold font-poppins uppercase tracking-[0.28em] text-zinc-100">
              Store Flow
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-zinc-50">Stacked shopping wireframe</h2>

            <div className="mt-6 space-y-4">
              <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                <h3 className="text-lg font-semibold text-zinc-900">Curated Catalog</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  Products are grouped by daily need so shoppers can scan faster.
                </p>
              </article>

              <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                <h3 className="text-lg font-semibold text-zinc-900">Simple Checkout</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  Product pages keep price, stock, and action buttons easy to find.
                </p>
              </article>

              <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                <h3 className="text-lg font-semibold text-zinc-900">Pickup Ready</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  Store information stays direct for students who need quick order updates.
                </p>
              </article>
            </div>
          </div>

          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              Category Grid
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="flex aspect-square items-center justify-center rounded-[1.25rem] bg-zinc-200">
                <img
                  src="https://scontent.fmnl9-1.fna.fbcdn.net/v/t39.30808-6/649665837_26045659851758556_2248138805942360528_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=e06c5d&_nc_eui2=AeHIUyetjT-0EO4K5XYC7moIPKWMSToSO0s8pYxJOhI7S4c-l69H4g6AwfGHnH-2HSdFCfw36XTS-bOAUk797XRk&_nc_ohc=8k28CG4Zs90Q7kNvwHlChyR&_nc_oc=AdrEe1D3MObH_1QzxUYkeL2OwSW-velEukbk2e_EKXMnOV41U026IfWyxpRxG_zdqxE&_nc_zt=23&_nc_ht=scontent.fmnl9-1.fna&_nc_gid=a_NgB8FMWTg179M_mIESlQ&_nc_ss=7a3a8&oh=00_Af2qJtasm-Os1KJWv4Dq4OAgf5QjERDd3w0JSnioM_ay-A&oe=69E88E25"
                  alt="" 
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex aspect-square items-center justify-center rounded-[1.25rem] bg-zinc-200">
                <img
                  src="https://down-ph.img.susercontent.com/file/ph-11134207-7qul5-lhd2xmdy9drab0"
                  alt="" 
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex aspect-square items-center justify-center rounded-[1.25rem] bg-zinc-200">
                <img
                  src="https://scontent.fmnl9-4.fna.fbcdn.net/v/t1.6435-9/118047924_318499152924898_8090443223737969324_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeE5oJmfoUegic1j-73YTjSAwZLEjGtQf5LBksSMa1B_kg-RVFLRchA5N53U-Z1CyKur_IEu1MIDwJGTzZ3DTi2m&_nc_ohc=_wf5pAvnDisQ7kNvwFBxpjA&_nc_oc=Adois7yId41YsL2pZdNhv1YddYPhsIqTyieYl-PJx6UcFaU3e6t35Sr1puMjeQbserM&_nc_zt=23&_nc_ht=scontent.fmnl9-4.fna&_nc_gid=cVtLijNVbgvMl-LuSjNijQ&_nc_ss=7a3a8&oh=00_Af0Ils_RuP6y4skgDUxSpXlFro7y5J-hGcbTcnYgKGCy5Q&oe=6A0A1245"
                  alt="" 
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex aspect-square items-center justify-center rounded-[1.25rem] bg-zinc-200">
                <img
                  src="https://scontent.fmnl9-7.fna.fbcdn.net/v/t39.30808-6/472333798_1331029615005175_4497969126398793883_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeFG21fYWlLrQbWGbKEJlrU9-vDpcsBQ7pX68OlywFDulV0Na9Z49ssCXK6F2WJELkR2Jn50jialeWPMG6KLTljM&_nc_ohc=zfb4nxfVFcwQ7kNvwFXa-YE&_nc_oc=AdpBj7dZuPzOdWUviFF3I59psptSjavY2g_Llb4Bpuaq6cHYf7YMuvUG7ftewPYRkFc&_nc_zt=23&_nc_ht=scontent.fmnl9-7.fna&_nc_gid=_qU3Tlkh0Giajc1r-6ZbPg&_nc_ss=7a3a8&oh=00_Af1NguRPtf2hyDJvKDJPkBuDnH3JNH-grpA7RnGO0E5iyg&oe=69E87C23"
                  alt="" 
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <Button to="/products" className="mt-5">View Products</Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
