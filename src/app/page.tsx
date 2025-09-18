import Image from "next/image";

const Home = () => {
  return (
    <div className="flex flex-col items-center text-center space-y-6">
      <h2 className="text-3xl font-bold">Welcome to My Website</h2>
      <p className="text-lg text-gray-600">
        This is a simple Next.js 15 website using TypeScript & Tailwind CSS.
      </p>
      <Image
        src="/vercel.svg.jpg"
        alt="Sample"
        width={200}
        height={200}
        className="rounded-lg shadow-lg"
      />
    </div>
  );
};

export default Home;
