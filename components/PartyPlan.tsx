export default function PartyPlan() {
    const plan = [
      { time: "3:30 PM", activity: "Welcome & device setup" },
      { time: "3:45 PM", activity: "Game time begins (private server)" },
      { time: "5:15 PM", activity: "Cake & birthday wishes" },
      { time: "5:45 PM", activity: "Final matches & screenshots" },
      { time: "6:30 PM", activity: "GG & wrap-up!" },
    ];
  
    return (
      <section className="mt-10 bg-white text-black p-6 rounded-2xl shadow-xl max-w-xl w-full">
        <h2 className="text-2xl font-bold mb-4">🧁 Party Plan</h2>
        <ul className="space-y-3 text-left">
          {plan.map((item, index) => (
            <li
              key={index}
              className="flex items-center gap-3 bg-gray-100 p-3 rounded-xl shadow-sm"
            >
              <span className="font-bold text-indigo-600 w-20">{item.time}</span>
              <span className="text-gray-800">{item.activity}</span>
            </li>
          ))}
        </ul>
      </section>
    );
  }
  