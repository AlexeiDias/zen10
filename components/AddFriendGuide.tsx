"use client";
import Image from "next/image";

export default function AddFriendGuide() {
  return (
    <section className="mt-10 bg-white text-black p-6 rounded-2xl shadow-xl max-w-2xl w-full">
      <h2 className="text-2xl font-bold mb-4">👥 How to Add Zen as a Friend</h2>

      <p className="mb-4">
        If you’re not already connected with Zen, follow these steps to join the
        private servers. You can either <strong>scan the QR code</strong> below or
        click the <strong>profile link</strong> to get to Zen’s profile.
      </p>

      {/* QR Code for Zen’s profile */}
      <div className="flex flex-col items-center mb-6">
        <Image
          src="/Zen_10_profile.png"
          alt="Zen's Roblox Profile QR"
          width={200}
          height={200}
          className="rounded-xl shadow-lg"
        />
        <a
          href="https://www.roblox.com/users/profile?username=Zen_10"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-bold"
        >
          🔗 Open Zen’s Roblox Profile
        </a>
        <p className="text-sm text-gray-600 mt-2">
          (Tap the link if you prefer not to scan.)
        </p>
      </div>

      <ol className="list-decimal list-inside space-y-3 text-left">
        <li>
          <strong>Scan Zen’s Profile QR:</strong> Open your camera, point at the
          code, and tap the popup. If it asks, choose{" "}
          <em>“Open in Roblox”</em>. If scanning doesn’t work, click the profile
          link above.
        </li>
        <li>
          <strong>Send a Friend Request:</strong> On Zen’s profile, tap{" "}
          <em>Add Friend</em>. Wait until Zen accepts your request.
        </li>
        <li>
          <strong>After Zen Accepts:</strong> Return to this site and scan the
          game QR codes (Cursed Islands or Natural Disaster Survival) or click
          their Join buttons. You’ll now be able to enter the private servers.
        </li>
      </ol>

      <div className="mt-6">
        <h3 className="font-semibold mb-2">🛠 Troubleshooting</h3>
        <ul className="list-disc list-inside space-y-2 text-sm">
          <li>
            If the link opens in a browser, look for{" "}
            <em>“Open in Roblox”</em>.
          </li>
          <li>
            Make sure Zen <strong>accepted your request</strong> before trying
            again.
          </li>
          <li>Close and reopen the Roblox app if it doesn’t refresh.</li>
          <li>
            You can also search for <strong>Zen_10</strong> inside the Roblox
            app to send a request.
          </li>
        </ul>
      </div>
    </section>
  );
}
