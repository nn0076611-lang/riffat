import Image from "next/image";

export default function Services() {
  return (
    <section className="p-10 flex flex-col md:flex-row items-center gap-6">
      <Image
        src="/health2.jpg"
        alt="Services"
        width={400}
        height={300}
        className="rounded"
      />

      <div>
        <h2 className="text-2xl font-bold mb-4">
          Our Services
        </h2>

        <ul className="list-disc ml-5 text-gray-600">
          <li>Health awareness programs</li>
          <li>Online consultations</li>
          <li>Fitness guidance</li>
        </ul>
      </div>
    </section>
  );
}