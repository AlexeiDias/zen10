import Countdown from "@/components/Countdown";
import AddFriendGuide from "@/components/AddFriendGuide";
import PartyPlan from "@/components/PartyPlan";
import NotesForGrownUps from "@/components/NotesForGrownUps";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-5xl font-extrabold mb-2">🎉 Zen Level 10 Birthday Party!</h1>
      <p className="text-xl mb-6">October 4, 2025 — 3:30 PM – 6:30 PM PT</p>

      <Countdown />

      <section className="mt-10 bg-white text-black p-6 rounded-2xl shadow-xl max-w-xl w-full">
        <h2 className="text-2xl font-bold mb-4">📍 Where</h2>
        <p>Virtual: Roblox private servers — <strong>Zen_10</strong></p>
        <p>In-Person: 9033 Stinson Beach Way, Elk Grove, CA</p>
        <p className="mt-2 italic">Bring your device and charger to join the game!</p>
      </section>
      <section>
      <AddFriendGuide />
      </section>

      <section className="mt-10 max-w-xl w-full">
        <h2 className="text-2xl font-bold mb-4">🎮 Join the Games</h2>
        <div className="flex flex-col items-center gap-6">
          <div>
            <h3 className="text-lg font-semibold">🏝️ Cursed Islands</h3>
            <img src="/cursed-islands-qr.png" alt="Cursed Islands QR" className="mx-auto w-40" />
            <a href="https://www.roblox.com/share?code=bd5efcb6d6bac2419fe8bd7873584a29&type=Server"
               target="_blank"
               className="mt-2 inline-block bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl font-bold">
              Join Cursed Islands
            </a>
          </div>
          <div>
            <h3 className="text-lg font-semibold">🌪️ Natural Disaster Survival</h3>
            <img src="/natural-disaster-qr.png" alt="Natural Disaster QR" className="mx-auto w-40" />
            <a href="https://www.roblox.com/share?code=66f2026a4c708940b341cea27cde2808&type=Server"
               target="_blank"
               className="mt-2 inline-block bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-xl font-bold">
              Join Natural Disaster
            </a>
          </div>
        </div>
      </section>
      <section>
      <PartyPlan />
      </section>

      <section className="mt-10 bg-white text-black p-6 rounded-2xl shadow-xl max-w-xl w-full">
        <h2 className="text-2xl font-bold mb-4">✅ RSVP</h2>
        <p>Please RSVP by September 28 with your Roblox username and whether you’ll join virtually or in person.</p>
        <p className="mt-2">
  RSVP texting:{" "}
  <a
    href="sms:+14157059104"
    className="text-blue-600 underline font-semibold"
  >
    415-705-9104
  </a>
</p>
      </section>
      <section>
      <NotesForGrownUps />
      </section>
    </main>
  );
}
