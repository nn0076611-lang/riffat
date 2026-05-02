import Image from "next/image";

export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between p-10 gap-6">
      <div>
        <h1 className="text-4xl font-bold mb-4">
          Your Health Matters 💙
        </h1>
        <p className="max-w-md text-gray-600">
          Learn how to maintain a healthy lifestyle and stay fit with expert advice.
        </p>
      </div>

      <Image
        src="/health1.jpg"
        alt="Health"
        width={400}
        height={300}
        className="rounded"
      />
    </section>
  );
}