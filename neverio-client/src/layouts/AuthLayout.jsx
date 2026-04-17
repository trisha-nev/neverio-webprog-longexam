import { Outlet } from 'react-router-dom';


const AuthLayout = () => {
  return (
    <section className="min-h-screen bg-zinc-100 text-zinc-900">
      <div className="grid min-h-screen w-full lg:grid-cols-[1fr_0.95fr]">
        <div className="relative hidden overflow-hidden lg:block">
          <img
            src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhhngFo73Mig5dNLbKH6JSMtxOpw6eFbfJh0tLh9PRZN_q0QPrB7W0v4VmP0VOyEy9_-h4uXkQvrYbUH9_A4dZMtQfCS54wn9KqXg8vLaapM1SJ47KS0cRbXSWI5xYgUPQq--50Wh1Cxy8Ilpd_axxkTnIU6uv_-DxFKyFDMhjV2ctSr01brrRsp1QxJQ/s2048/329146290_1665296107266317_1900139332902217413_n.jpg"
            alt="Campus marketplace"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        <main className="flex items-center bg-zinc-50 px-6 py-10 sm:px-10 lg:px-16">
          <div className="mx-auto w-full max-w-md">
            <Outlet />
          </div>
        </main>
      </div>
    </section>
  );
};

export default AuthLayout;
