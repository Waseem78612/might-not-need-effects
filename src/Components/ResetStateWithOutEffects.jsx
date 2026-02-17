import { useState } from "react";

export default function ResetStateWithOutEffects({
  savedContact = {},
  onSave,
}) {
  // ✅ Provide fallback values to prevent undefined error
  const [name, setName] = useState(savedContact.name || "");
  const [email, setEmail] = useState(savedContact.email || "");

  return (
    <div
      className="
      min-h-fit h-auto max-h-full
      w-full max-w-4xl mx-auto
      p-5
      bg-gradient-to-br from-gray-50 to-gray-100
      dark:from-gray-900 dark:to-gray-800
      text-gray-900 dark:text-gray-100
      rounded-2xl shadow-xl dark:shadow-gray-900/50
      transition-all duration-300
      my-6 md:my-8 lg:my-10
    "
    >
      {/* Header Section */}
      <div
        className="
        text-center mb-8 md:mb-10 lg:mb-12
        pb-4 md:pb-5 lg:pb-6
        border-b-2 border-gray-300 dark:border-gray-700
      "
      >
        <h1
          className="
          text-[clamp(1.5rem,5vw,3.5rem)]
          font-bold
          text-gray-800 dark:text-white
          mb-3
          flex flex-wrap items-center justify-center gap-x-2 gap-y-1
        "
        >
          <span className="text-blue-500 dark:text-blue-400">🔄</span>
          <span>Reset</span>
          <span>State</span>
          <span>Without</span>
          <span>Effects</span>
        </h1>
        <p
          className="
          text-[clamp(0.75rem,2.5vw,1.125rem)]
          text-gray-600 dark:text-gray-400
        "
        >
          Using key prop to reset form state • No useEffect needed
        </p>
      </div>

      {/* Stats Cards */}
      <div
        className="
        grid grid-cols-2 sm:grid-cols-4
        gap-2 sm:gap-4
        mb-8 md:mb-10 lg:mb-12
      "
      >
        <StatCard
          icon="📋"
          label="Contact ID"
          value={savedContact.id !== undefined ? `#${savedContact.id}` : "New"}
          color="blue"
        />
        <StatCard
          icon="✅"
          label="Name Field"
          value={name ? "Filled" : "Empty"}
          color={name ? "green" : "yellow"}
        />
        <StatCard
          icon="📧"
          label="Email Field"
          value={email ? "Filled" : "Empty"}
          color={email ? "green" : "yellow"}
        />
        <StatCard
          icon="🔄"
          label="Reset Method"
          value="Key Prop"
          color="purple"
        />
      </div>

      {/* Edit Contact Form Card */}
      <section
        className="
        min-h-fit h-auto max-h-full
        w-full max-w-2xl mx-auto
        mb-8 md:mb-10 lg:mb-12
        p-4 sm:p-6 md:p-8
        bg-white dark:bg-gray-800
        rounded-2xl shadow-xl
        border border-gray-200 dark:border-gray-700
        transition-all duration-300
        hover:shadow-2xl
      "
      >
        {/* Form Header */}
        <div
          className="
          flex items-center justify-between
          mb-6 pb-4
          border-b border-gray-200 dark:border-gray-700
        "
        >
          <h2
            className="
            text-[clamp(1.25rem,3vw,2rem)]
            font-semibold
            text-gray-800 dark:text-white
            flex items-center gap-2
          "
          >
            <span className="text-blue-500 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg">
              ✏️
            </span>
            Edit Contact
          </h2>

          {/* Status Badge */}
          <div
            className="
            px-3 py-1
            bg-green-100 dark:bg-green-900/30
            text-green-700 dark:text-green-300
            text-[clamp(0.75rem,1.5vw,0.875rem)]
            font-medium
            rounded-full
          "
          >
            {savedContact.id !== undefined
              ? `ID: ${savedContact.id}`
              : "New Contact"}
          </div>
        </div>

        {/* Name Input */}
        <div className="mb-5">
          <label
            className="
            block
            text-[clamp(0.875rem,2vw,1rem)]
            font-medium
            text-gray-700 dark:text-gray-300
            mb-2
            flex items-center gap-2
          "
          >
            <span className="text-blue-500 dark:text-blue-400">👤</span>
            Full Name
          </label>
          <div className="relative group">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter full name..."
              className="
                w-full
                px-4 py-3 sm:px-5 sm:py-4
                text-[clamp(0.875rem,2vw,1rem)] sm:text-[clamp(1rem,2.5vw,1.125rem)]
                bg-gray-50 dark:bg-gray-900
                text-gray-900 dark:text-gray-100
                placeholder-gray-400 dark:placeholder-gray-500
                border-2 border-gray-200 dark:border-gray-700
                rounded-xl
                focus:outline-none focus:border-blue-500 dark:focus:border-blue-400
                focus:ring-4 focus:ring-blue-500/20 dark:focus:ring-blue-400/20
                transition-all duration-200
                group-hover:border-blue-300 dark:group-hover:border-blue-700
              "
            />
            {name && (
              <span
                className="
                absolute right-3 top-1/2 -translate-y-1/2
                text-green-500 dark:text-green-400
                text-xl
              "
              >
                ✓
              </span>
            )}
          </div>
        </div>

        {/* Email Input */}
        <div className="mb-6">
          <label
            className="
            block
            text-[clamp(0.875rem,2vw,1rem)]
            font-medium
            text-gray-700 dark:text-gray-300
            mb-2
            flex items-center gap-2
          "
          >
            <span className="text-blue-500 dark:text-blue-400">📧</span>
            Email Address
          </label>
          <div className="relative group">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address..."
              className="
                w-full
                px-4 py-3 sm:px-5 sm:py-4
                text-[clamp(0.875rem,2vw,1rem)] sm:text-[clamp(1rem,2.5vw,1.125rem)]
                bg-gray-50 dark:bg-gray-900
                text-gray-900 dark:text-gray-100
                placeholder-gray-400 dark:placeholder-gray-500
                border-2 border-gray-200 dark:border-gray-700
                rounded-xl
                focus:outline-none focus:border-blue-500 dark:focus:border-blue-400
                focus:ring-4 focus:ring-blue-500/20 dark:focus:ring-blue-400/20
                transition-all duration-200
                group-hover:border-blue-300 dark:group-hover:border-blue-700
              "
            />
            {email && (
              <span
                className="
                absolute right-3 top-1/2 -translate-y-1/2
                text-green-500 dark:text-green-400
                text-xl
              "
              >
                ✓
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => {
              const updatedData = {
                id: savedContact.id,
                name: name,
                email: email,
              };
              onSave(updatedData);
            }}
            disabled={!name.trim() || !email.trim()}
            className={`
              flex-1
              px-6 py-3 sm:px-8 sm:py-4
              text-[clamp(0.875rem,2vw,1rem)] sm:text-[clamp(1rem,2.5vw,1.125rem)]
              font-semibold
              rounded-xl
              shadow-md hover:shadow-lg
              transition-all duration-200
              transform hover:scale-[1.02] active:scale-[0.98]
              flex items-center justify-center gap-2
              relative overflow-hidden group
              ${
                !name.trim() || !email.trim()
                  ? "bg-gray-400 dark:bg-gray-600 cursor-not-allowed opacity-50"
                  : "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 dark:from-green-600 dark:to-green-700 dark:hover:from-green-700 dark:hover:to-green-800 text-white"
              }
            `}
          >
            {!name.trim() || !email.trim() ? (
              <span className="flex items-center gap-2">
                <span>⛔</span>
                <span>Complete Fields</span>
              </span>
            ) : (
              <>
                <span className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
                <span className="relative flex items-center gap-2">
                  <span>💾</span>
                  <span>Save Changes</span>
                </span>
              </>
            )}
          </button>

          <button
            onClick={() => {
              setName(savedContact.name || "");
              setEmail(savedContact.email || "");
            }}
            className="
              flex-1
              px-6 py-3 sm:px-8 sm:py-4
              text-[clamp(0.875rem,2vw,1rem)] sm:text-[clamp(1rem,2.5vw,1.125rem)]
              font-semibold
              bg-gradient-to-r from-yellow-500 to-yellow-600
              hover:from-yellow-600 hover:to-yellow-700
              dark:from-yellow-600 dark:to-yellow-700
              dark:hover:from-yellow-700 dark:hover:to-yellow-800
              text-white
              rounded-xl
              shadow-md hover:shadow-lg
              transition-all duration-200
              transform hover:scale-[1.02] active:scale-[0.98]
              flex items-center justify-center gap-2
              relative overflow-hidden group
            "
          >
            <span className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
            <span className="relative flex items-center gap-2">
              <span>🔄</span>
              <span>Reset Form</span>
            </span>
          </button>
        </div>

        {/* Form Status */}
        <div
          className="
          mt-4
          flex items-center justify-between
          text-[clamp(0.75rem,1.5vw,0.875rem)]
          text-gray-500 dark:text-gray-400
        "
        >
          <div className="flex items-center gap-2">
            <span
              className={`
              w-2 h-2 rounded-full
              ${name && email ? "bg-green-500" : "bg-yellow-500"}
              animate-pulse
            `}
            ></span>
            <span>{name && email ? "Ready to save" : "Fill all fields"}</span>
          </div>
          <span className="font-mono">
            Changes:{" "}
            {name !== savedContact.name || email !== savedContact.email
              ? "✓"
              : "○"}
          </span>
        </div>
      </section>

      {/* How It Works Section */}
      <div
        className="
        min-h-fit h-auto max-h-full
        w-full
        p-4 sm:p-6
        bg-white dark:bg-gray-800
        rounded-xl
        border border-gray-200 dark:border-gray-700
        shadow-lg
      "
      >
        <h3
          className="
          text-[clamp(1rem,3vw,1.5rem)]
          font-semibold
          text-gray-800 dark:text-white
          mb-4
          flex items-center gap-2
        "
        >
          <span className="text-blue-500 dark:text-blue-400">⚡</span>
          No useEffect Needed!
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Before - With Effect */}
          <div
            className="
            p-4
            bg-red-50 dark:bg-red-900/20
            rounded-xl
            border border-red-200 dark:border-red-800
          "
          >
            <h4
              className="
              font-semibold text-red-700 dark:text-red-400
              mb-3
              text-[clamp(0.875rem,2vw,1rem)]
              flex items-center gap-2
            "
            >
              <span>❌</span>
              Before (with useEffect)
            </h4>
            <code
              className="
              block
              p-3
              bg-gray-900 dark:bg-gray-950
              rounded-lg
              text-red-400
              font-mono text-[clamp(0.625rem,1.5vw,0.75rem)]
              overflow-x-auto
            "
            >
              useEffect(() ={">"} {"{"}
              {"\n"} setName(savedContact.name);
              {"\n"} setEmail(savedContact.email);
              {"\n}"}, [savedContact]);
            </code>
          </div>

          {/* After - With Key Prop */}
          <div
            className="
            p-4
            bg-green-50 dark:bg-green-900/20
            rounded-xl
            border border-green-200 dark:border-green-800
          "
          >
            <h4
              className="
              font-semibold text-green-700 dark:text-green-400
              mb-3
              text-[clamp(0.875rem,2vw,1rem)]
              flex items-center gap-2
            "
            >
              <span>✅</span>
              After (with key prop)
            </h4>
            <code
              className="
              block
              p-3
              bg-gray-900 dark:bg-gray-950
              rounded-lg
              text-green-400
              font-mono text-[clamp(0.625rem,1.5vw,0.75rem)]
              overflow-x-auto
            "
            >
              &lt;ResetStateWithOutEffects
              {"\n"} key={"{"}selectedId{"}"}
              {"\n"} savedContact={"{"}selectedContact{"}"}
              {"\n"} onSave={"{"}handleSave{"}"}
              {"\n"}/&gt;
            </code>
          </div>
        </div>

        {/* Key Benefits */}
        <div
          className="
          mt-4
          grid grid-cols-1 sm:grid-cols-3
          gap-3
        "
        >
          <BenefitItem
            icon="🔄"
            title="Auto Reset"
            description="Form resets when contact changes via key prop"
          />
          <BenefitItem
            icon="⚡"
            title="No Effect"
            description="Zero useEffect hooks, cleaner code"
          />
          <BenefitItem
            icon="🎯"
            title="Predictable"
            description="Fresh component instance every time"
          />
        </div>
      </div>

      {/* Footer */}
      <div
        className="
        mt-8 md:mt-10 lg:mt-12
        pt-4 md:pt-5 lg:pt-6
        border-t-2 border-gray-300 dark:border-gray-700
        text-center
        space-y-2
      "
      >
        <p
          className="
          text-[clamp(0.75rem,1.5vw,0.875rem)]
          text-gray-500 dark:text-gray-400
        "
        >
          ✨ Zero Effects • Using key prop for state reset
        </p>
        <div
          className="
          inline-flex items-center gap-2
          px-4 py-2
          bg-blue-100 dark:bg-blue-900/30
          text-blue-700 dark:text-blue-300
          text-[clamp(0.625rem,1.5vw,0.75rem)]
          font-mono
          rounded-full
        "
        >
          <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
          Try selecting different contacts - form resets automatically!
        </div>
      </div>
    </div>
  );
}

// Stat Card Component
function StatCard({ icon, label, value, color }) {
  const colorClasses = {
    blue: "text-blue-600 dark:text-blue-400",
    green: "text-green-600 dark:text-green-400",
    yellow: "text-yellow-600 dark:text-yellow-400",
    purple: "text-purple-600 dark:text-purple-400",
    red: "text-red-600 dark:text-red-400",
  };

  return (
    <div
      className="
      p-3 sm:p-5
      bg-white dark:bg-gray-800
      rounded-xl
      border border-gray-200 dark:border-gray-700
      shadow-md
      text-center
      hover:shadow-xl
      transition-all duration-300
      group
    "
    >
      <div
        className="
        text-2xl sm:text-3xl mb-2
        group-hover:scale-110
        transition-transform duration-200
      "
      >
        {icon}
      </div>
      <div
        className="
        text-[clamp(0.625rem,1.5vw,0.75rem)] sm:text-[clamp(0.75rem,2vw,0.875rem)]
        uppercase tracking-wider
        text-gray-500 dark:text-gray-400
      "
      >
        {label}
      </div>
      <div
        className={`
        text-lg sm:text-xl md:text-2xl
        font-bold
        ${colorClasses[color]}
        group-hover:scale-110
        transition-transform duration-200
      `}
      >
        {value}
      </div>
    </div>
  );
}

// Benefit Item Component
function BenefitItem({ icon, title, description }) {
  return (
    <div
      className="
      p-3
      bg-gray-50 dark:bg-gray-900/50
      rounded-lg
      border border-gray-200 dark:border-gray-700
      text-center
      hover:border-blue-300 dark:hover:border-blue-700
      transition-all duration-200
    "
    >
      <div className="text-2xl mb-2">{icon}</div>
      <h4
        className="
        font-semibold
        text-gray-800 dark:text-white
        text-[clamp(0.875rem,2vw,1rem)]
        mb-1
      "
      >
        {title}
      </h4>
      <p
        className="
        text-[clamp(0.75rem,1.5vw,0.875rem)]
        text-gray-600 dark:text-gray-400
      "
      >
        {description}
      </p>
    </div>
  );
}
