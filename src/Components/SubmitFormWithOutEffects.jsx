import { useState } from "react";

export default function SubmitFormWithOutEffects() {
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    sendMessage(message);
    setShowForm(false);
  }

  function handleOpenChat() {
    setMessage("");
    setShowForm(true);
  }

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
          <span className="text-blue-500 dark:text-blue-400">📝</span>
          <span>Submit</span>
          <span>Form</span>
          <span>Without</span>
          <span>Effects</span>
        </h1>
        <p
          className="
          text-[clamp(0.75rem,2.5vw,1.125rem)]
          text-gray-600 dark:text-gray-400
        "
        >
          Clean, predictable form submission • Zero useEffect hooks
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
          icon="💬"
          label="Message"
          value={message ? `${message.length} chars` : "Empty"}
          color={message ? "blue" : "yellow"}
        />
        <StatCard
          icon="🎯"
          label="Status"
          value={showForm ? "Form" : "Thank You"}
          color={showForm ? "green" : "purple"}
        />
        <StatCard icon="🔄" label="Method" value="Direct" color="green" />
        <StatCard icon="⚡" label="Effects" value="0" color="red" />
      </div>

      {/* Main Content */}
      {!showForm ? (
        <ThankYouScreen onOpenChat={handleOpenChat} />
      ) : (
        <MessageForm
          message={message}
          setMessage={setMessage}
          onSubmit={handleSubmit}
        />
      )}

      {/* How It Works Section */}
      <HowItWorksSection />
    </div>
  );
}

// Thank You Screen Component
function ThankYouScreen({ onOpenChat }) {
  return (
    <div
      className="
      min-h-fit h-auto max-h-full
      w-full max-w-md mx-auto
      mb-8 md:mb-10 lg:mb-12
      p-6 sm:p-8
      bg-gradient-to-br from-green-50 to-green-100
      dark:from-gray-800 dark:to-gray-900
      rounded-2xl shadow-xl
      text-center
      border border-green-200 dark:border-green-900
      transform hover:scale-[1.02] transition-transform duration-300
    "
    >
      {/* Success Animation */}
      <div className="relative mb-6">
        <div
          className="
          w-20 h-20 mx-auto
          bg-green-500 dark:bg-green-600
          rounded-full
          flex items-center justify-center
          animate-bounce
        "
        >
          <span className="text-4xl">🎉</span>
        </div>
        <div
          className="
          absolute inset-0
          bg-green-500/20 dark:bg-green-600/20
          rounded-full
          animate-ping
        "
        ></div>
      </div>

      <h2
        className="
        text-[clamp(1.5rem,4vw,2.5rem)]
        font-bold
        text-green-700 dark:text-green-400
        mb-3
      "
      >
        Thank You!
      </h2>

      <p
        className="
        text-[clamp(0.875rem,2vw,1.125rem)]
        text-gray-600 dark:text-gray-300
        mb-6
      "
      >
        Your message has been sent successfully. We'll get back to you soon!
      </p>

      <button
        onClick={onOpenChat}
        className="
          group
          px-8 py-4
          text-[clamp(0.875rem,2vw,1rem)] sm:text-[clamp(1rem,2.5vw,1.125rem)]
          font-semibold
          bg-gradient-to-r from-blue-500 to-blue-600
          hover:from-blue-600 hover:to-blue-700
          dark:from-blue-600 dark:to-blue-700
          dark:hover:from-blue-700 dark:hover:to-blue-800
          text-white
          rounded-xl
          shadow-lg hover:shadow-xl
          transition-all duration-200
          transform hover:scale-105
          flex items-center justify-center gap-3
          mx-auto
          relative overflow-hidden
        "
      >
        <span className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
        <span className="relative flex items-center gap-2">
          <span className="text-xl">💬</span>
          <span>Open Chat</span>
          <span
            className="
            absolute -top-1 -right-2
            w-2 h-2
            bg-yellow-400
            rounded-full
            animate-ping
          "
          ></span>
        </span>
      </button>

      {/* Decorative Elements */}
      <div
        className="
        mt-6
        flex justify-center gap-2
        text-green-400 dark:text-green-600
      "
      >
        <span className="animate-pulse">✨</span>
        <span className="animate-pulse delay-100">✨</span>
        <span className="animate-pulse delay-200">✨</span>
      </div>
    </div>
  );
}

// Message Form Component
function MessageForm({ message, setMessage, onSubmit }) {
  return (
    <form
      onSubmit={onSubmit}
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
          <span
            className="
            bg-blue-100 dark:bg-blue-900/30
            p-2 rounded-lg
            text-blue-500 dark:text-blue-400
          "
          >
            💬
          </span>
          Send a Message
        </h2>

        {/* Character Counter Badge */}
        <div
          className="
          px-3 py-1
          bg-blue-100 dark:bg-blue-900/30
          text-blue-700 dark:text-blue-300
          text-[clamp(0.75rem,1.5vw,0.875rem)]
          font-medium
          rounded-full
        "
        >
          {message.length} / 500
        </div>
      </div>

      {/* Textarea */}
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
          <span className="text-blue-500 dark:text-blue-400">📝</span>
          Your Message
        </label>
        <div className="relative group">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message here..."
            maxLength={500}
            className="
              w-full
              min-h-[150px] sm:min-h-[180px] md:min-h-[200px]
              p-4 sm:p-5
              text-[clamp(0.875rem,2vw,1rem)] sm:text-[clamp(1rem,2.5vw,1.125rem)]
              bg-gray-50 dark:bg-gray-900
              text-gray-900 dark:text-gray-100
              placeholder-gray-400 dark:placeholder-gray-500
              border-2 border-gray-200 dark:border-gray-700
              rounded-xl
              focus:outline-none focus:border-blue-500 dark:focus:border-blue-400
              focus:ring-4 focus:ring-blue-500/20 dark:focus:ring-blue-400/20
              transition-all duration-200
              resize-y
              group-hover:border-blue-300 dark:group-hover:border-blue-700
            "
          />
          {/* Character Progress Bar */}
          <div
            className="
            absolute bottom-2 right-2
            w-16 h-16
          "
          >
            <svg className="transform -rotate-90 w-16 h-16">
              <circle
                cx="32"
                cy="32"
                r="28"
                stroke="currentColor"
                strokeWidth="4"
                fill="transparent"
                className="text-gray-200 dark:text-gray-700"
              />
              <circle
                cx="32"
                cy="32"
                r="28"
                stroke="currentColor"
                strokeWidth="4"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 28}
                strokeDashoffset={2 * Math.PI * 28 * (1 - message.length / 500)}
                className="text-blue-500 dark:text-blue-400 transition-all duration-300"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Message Stats */}
      <div
        className="
        grid grid-cols-3 gap-3
        mb-6
      "
      >
        <MessageStat
          label="Words"
          value={message.trim() ? message.trim().split(/\s+/).length : 0}
          color="blue"
        />
        <MessageStat label="Characters" value={message.length} color="green" />
        <MessageStat
          label="Remaining"
          value={500 - message.length}
          color="purple"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={message.trim() === ""}
        className={`
          w-full
          px-6 py-4 sm:px-8 sm:py-5
          text-[clamp(0.875rem,2vw,1rem)] sm:text-[clamp(1rem,2.5vw,1.125rem)]
          font-semibold
          rounded-xl
          shadow-lg hover:shadow-xl
          transition-all duration-200
          transform hover:scale-[1.02] active:scale-[0.98]
          flex items-center justify-center gap-3
          relative overflow-hidden group
          ${
            message.trim() === ""
              ? "bg-gray-400 dark:bg-gray-600 cursor-not-allowed opacity-50"
              : "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 dark:from-blue-600 dark:to-blue-700 dark:hover:from-blue-700 dark:hover:to-blue-800 text-white"
          }
        `}
      >
        {message.trim() === "" ? (
          <>
            <span>⛔</span>
            <span>Type a message</span>
          </>
        ) : (
          <>
            <span className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
            <span className="relative flex items-center gap-2">
              <span className="text-xl">📤</span>
              <span>Send Message</span>
              <span
                className="
                absolute -top-1 -right-2
                w-2 h-2
                bg-yellow-400
                rounded-full
                animate-ping
              "
              ></span>
            </span>
          </>
        )}
      </button>
    </form>
  );
}

// Message Stat Component
function MessageStat({ label, value, color }) {
  const colorClasses = {
    blue: "text-blue-600 dark:text-blue-400",
    green: "text-green-600 dark:text-green-400",
    purple: "text-purple-600 dark:text-purple-400",
  };

  return (
    <div
      className="
      p-3
      bg-gray-50 dark:bg-gray-900/50
      rounded-lg
      border border-gray-200 dark:border-gray-700
      text-center
    "
    >
      <div
        className="
        text-[clamp(0.625rem,1.5vw,0.75rem)]
        uppercase tracking-wider
        text-gray-500 dark:text-gray-400
        mb-1
      "
      >
        {label}
      </div>
      <div
        className={`
        text-lg sm:text-xl md:text-2xl
        font-bold
        ${colorClasses[color]}
      `}
      >
        {value}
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

// How It Works Section
function HowItWorksSection() {
  return (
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
        Why No useEffect?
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
            {"\n"} if (!showForm) {"{"}
            {"\n"} sendMessage(message);
            {"\n"} {"}"}
            {"\n}"}, [showForm, message]);
          </code>
          <p
            className="
            mt-2
            text-[clamp(0.75rem,1.5vw,0.875rem)]
            text-red-600 dark:text-red-300
          "
          >
            ⚠️ Sends empty message on mount!
          </p>
        </div>

        {/* After - Direct Submit */}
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
            After (direct submit)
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
            function handleSubmit(e) {"{"}
            {"\n"} e.preventDefault();
            {"\n"} sendMessage(message);
            {"\n"} setShowForm(false);
            {"\n}"}
          </code>
          <p
            className="
            mt-2
            text-[clamp(0.75rem,1.5vw,0.875rem)]
            text-green-600 dark:text-green-300
          "
          >
            ✅ Sends only on form submit!
          </p>
        </div>
      </div>

      {/* Benefits Grid */}
      <div
        className="
        mt-4
        grid grid-cols-1 sm:grid-cols-3
        gap-3
      "
      >
        <BenefitItem
          icon="🎯"
          title="Predictable"
          description="Message only sends when user submits"
        />
        <BenefitItem
          icon="⚡"
          title="No Effects"
          description="Zero useEffect hooks, cleaner code"
        />
        <BenefitItem
          icon="🛡️"
          title="No Empty Messages"
          description="Fixed the empty message bug"
        />
      </div>

      {/* Console Preview */}
      <div
        className="
        mt-4
        p-3
        bg-gray-900 dark:bg-gray-950
        rounded-lg
        font-mono text-xs sm:text-sm
        text-green-400
      "
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span>Console Output Preview:</span>
        </div>
        <div>📨 Sending message: Hello World</div>
        <div className="text-gray-500">📨 Sending message: (never empty!)</div>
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

function sendMessage(message) {
  console.log("📨 Sending message: " + message);
}
