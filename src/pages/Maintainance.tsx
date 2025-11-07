import { Clock, RefreshCw, Wrench } from "lucide-react";

export default function MaintenancePage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: "#CBDCEB" }}
    >
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <div
            className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6"
            style={{ backgroundColor: "#1B3C53" }}
          >
            <Wrench className="w-10 h-10 text-white" />
          </div>

          <h1 className="text-3xl font-bold mb-4" style={{ color: "#1B3C53" }}>
            NEXGAD
          </h1>

          <h2
            className="text-2xl font-semibold mb-3"
            style={{ color: "#456882" }}
          >
            We're Under Maintenance
          </h2>

          <p
            className="text-base mb-6 leading-relaxed"
            style={{ color: "#456882" }}
          >
            We're currently performing scheduled maintenance to improve your
            experience. We'll be back online shortly.
          </p>

          <div className="space-y-3 mb-8">
            <div className="flex items-center justify-center gap-3">
              <Clock className="w-5 h-5" style={{ color: "#456882" }} />
              <span className="text-sm" style={{ color: "#456882" }}>
                Estimated downtime: 2-4 hours
              </span>
            </div>

            <div className="flex items-center justify-center gap-3">
              <RefreshCw className="w-5 h-5" style={{ color: "#456882" }} />
              <span className="text-sm" style={{ color: "#456882" }}>
                Last updated: {new Date().toLocaleTimeString()}
              </span>
            </div>
          </div>

          <button
            className="w-full py-3 px-6 rounded-lg text-white font-medium transition-opacity hover:opacity-90 active:opacity-80"
            style={{ backgroundColor: "#1B3C53" }}
            onClick={() => window.location.reload()}
          >
            Refresh Page
          </button>
        </div>

        <p className="text-center mt-6 text-sm" style={{ color: "#456882" }}>
          Thank you for your patience
        </p>
      </div>
    </div>
  );
}
