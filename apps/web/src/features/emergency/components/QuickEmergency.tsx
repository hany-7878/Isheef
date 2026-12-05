
"use client";

import { useState } from "react";
import {
  AlertTriangle,
  MapPin,
  Navigation,
  Phone,
  ShieldAlert,
  Copy,
  Share2,
  CheckCircle2,
  Loader2,
} from "lucide-react";

type LocationData = {
  latitude: number;
  longitude: number;
  accuracy: number;
};

export default function QuickEmergency() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [emergencyType, setEmergencyType] = useState("Physical violence");
  const [details, setDetails] = useState("");
  const [location, setLocation] = useState<LocationData | null>(null);
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const captureLocation = () => {
    if (!navigator.geolocation) {
      setMessage("Location services are not supported by this browser.");
      return;
    }

    setLoadingLocation(true);
    setMessage("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });
        setLoadingLocation(false);
        setMessage("Your location has been captured on this device.");
      },
      (error) => {
        setLoadingLocation(false);

        if (error.code === error.PERMISSION_DENIED) {
          setMessage("Location permission was denied. You can enter your location manually.");
        } else {
          setMessage("Unable to get your location. Please try again.");
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  };

  const locationUrl = location
    ? `https://www.google.com/maps?q=${location.latitude},${location.longitude}`
    : "";

  const emergencyMessage = [
    "ISHEEF - EMERGENCY SUPPORT REQUEST",
    "",
    `Name: ${name || "Not provided"}`,
    `Contact: ${phone || "Not provided"}`,
    `Emergency type: ${emergencyType}`,
    `Details: ${details || "Not provided"}`,
    "",
    location
      ? `Location: ${locationUrl}`
      : "Location: Not shared",
    "",
    "This message was prepared by the user. Please contact them safely if appropriate.",
  ].join("\n");

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(emergencyMessage);
      setCopied(true);
      setMessage("Emergency message copied.");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setMessage("Could not copy the message. Please try again.");
    }
  };

  const shareMessage = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "ISHEEF Emergency Request",
          text: emergencyMessage,
        });
      } catch {
        // The user may cancel the sharing window.
      }
    } else {
      await copyMessage();
    }
  };

  return (
    <main className="min-h-screen bg-[#fff8fb] px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <div className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-rose-100 p-3 text-rose-700">
              <ShieldAlert size={26} />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-rose-700">
                ISHEEF Emergency
              </p>
              <h1 className="text-2xl font-bold text-[#2c1322]">
                Get Help Quickly
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm leading-6 text-rose-900">
            If you are in immediate danger, move to a safer place if possible
            and contact a trusted person or verified local emergency service.
            Only share information when it is safe to do so.
          </p>
        </div>

        <section className="rounded-2xl border border-[#f5cde0] bg-white p-5 shadow-sm sm:p-7">
          <h2 className="text-lg font-bold text-[#2c1322]">
            Your basic information
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            You can leave any field blank if you do not feel safe providing it.
          </p>

          <div className="mt-5 space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Your name (optional)
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#9d174d]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Contact number (optional)
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Your safe contact number"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#9d174d]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                What kind of help do you need?
              </label>
              <select
                value={emergencyType}
                onChange={(e) => setEmergencyType(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#9d174d]"
              >
                <option>Physical violence</option>
                <option>Sexual violence</option>
                <option>Threats or intimidation</option>
                <option>Emotional or psychological abuse</option>
                <option>Child safety concern</option>
                <option>Unsafe living situation</option>
                <option>Other emergency</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Additional information (optional)
              </label>
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                rows={3}
                placeholder="Briefly describe what help you need..."
                className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#9d174d]"
              />
            </div>
          </div>

          <div className="my-6 border-t border-gray-100" />

          <div>
            <div className="flex items-center gap-2">
              <MapPin className="text-[#9d174d]" size={21} />
              <h2 className="text-lg font-bold text-[#2c1322]">
                Share your location
              </h2>
            </div>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Allow location access only if it is safe. Your browser will ask
              for permission before capturing your current location.
            </p>

            <button
              type="button"
              onClick={captureLocation}
              disabled={loadingLocation}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[#9d174d] px-4 py-3 font-semibold text-[#9d174d] transition hover:bg-pink-50 disabled:opacity-50"
            >
              {loadingLocation ? (
                <Loader2 className="animate-spin" size={19} />
              ) : (
                <Navigation size={19} />
              )}
              {loadingLocation ? "Getting location..." : "Capture my current location"}
            </button>

            {location && (
              <div className="mt-3 rounded-xl bg-green-50 p-4 text-sm text-green-800">
                <div className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 size={18} />
                  Location captured
                </div>
                <p className="mt-2 break-all">
                  {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}
                </p>
                <p className="mt-1">
                  Accuracy: approximately {Math.round(location.accuracy)} metres
                </p>
                <a
                  href={locationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block font-semibold underline"
                >
                  View on map
                </a>
                <button
                  type="button"
                  onClick={() => setLocation(null)}
                  className="ml-4 font-semibold underline"
                >
                  Remove location
                </button>
              </div>
            )}
          </div>

          {message && (
            <p role="status" className="mt-4 text-sm text-gray-600">
              {message}
            </p>
          )}

          <div className="mt-7 rounded-xl bg-amber-50 p-4">
            <div className="flex gap-2 text-amber-800">
              <AlertTriangle size={19} className="mt-0.5 shrink-0" />
              <p className="text-sm leading-6">
                This is a demonstration. Your information is not sent to
                emergency services or a support organization. Sharing is
                controlled by you.
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={copyMessage}
              className="flex items-center justify-center gap-2 rounded-xl border border-[#9d174d] px-4 py-3 font-semibold text-[#9d174d] hover:bg-pink-50"
            >
              {copied ? <CheckCircle2 size={19} /> : <Copy size={19} />}
              {copied ? "Copied" : "Copy emergency details"}
            </button>

            <button
              type="button"
              onClick={shareMessage}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#9d174d] px-4 py-3 font-semibold text-white hover:bg-[#831843]"
            >
              <Share2 size={19} />
              Share emergency details
            </button>
          </div>
        </section>

        <p className="mt-5 text-center text-xs leading-5 text-gray-500">
          Your safety comes first. Do not capture or share your location if
          doing so could put you at greater risk.
        </p>
      </div>
    </main>
  );
}
