import { Link } from 'react-router-dom';

function NotFoundPage() { 
    return (
        <div className="flex min-h-[calc(135vh-200px)] flex-col items-center justify-center px-4 bg-[#1B4264] text-zinc-50">
            <div className="text-center">
                <p className='text-[100px] font-bold font-poppins text-[#FFA400]'>404</p>
                <h1 className="text-3xl font-bold font-poppins text-zinc-50">Page Not Found</h1>
                <p className="mt-2 text-zinc-100 font-poppins">
                    The link you followed to get here must be broken...
                </p>
                <Link to="/">
                    <button className="mt-6 rounded-full border-2 border-zinc-900 bg-zinc-900 px-6 py-2 text-sm font-semibold font-poppins text-zinc-100 transition hover:bg-zinc-900/80 hover:text-zinc-100">
                        Go Back Home
                    </button>
                </Link>
            </div>
        </div>
    );
}

export default NotFoundPage;