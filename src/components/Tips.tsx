export default function Tips() {
  return (
    <section className="p-10 bg-white">
      <h2 className="text-2xl font-bold text-center mb-6">
        Health Tips
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-6 border rounded">
          <h3 className="font-bold mb-2">Stay Hydrated</h3>
          <p>Drink enough water daily.</p>
        </div>

        <div className="p-6 border rounded">
          <h3 className="font-bold mb-2">Balanced Diet</h3>
          <p>Eat nutritious food regularly.</p>
        </div>

        <div className="p-6 border rounded">
          <h3 className="font-bold mb-2">Regular Exercise</h3>
          <p>Stay active for a healthy life.</p>
        </div>
      </div>
    </section>
  );
}