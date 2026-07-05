import { MEETING_TYPES } from '../../utils/constants';

export default function DiscoveryBookingCard({
  selectedMeetingType,
  setSelectedMeetingType,
}) {
  return (
    <div className="mt-10 space-y-8">
      <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">
          ⏱ Meeting Duration
        </p>
        <h3 className="mt-3 text-2xl font-bold text-white">30 Minutes</h3>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Free technology consultation to understand your business, current
          systems and transformation goals.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">
          Step 1
        </p>

        <h3 className="mt-2 text-xl font-bold text-white">
          Choose Meeting Type
        </h3>

        <p className="mt-2 text-sm text-slate-300">
          Select how you would like to meet with Victora Technology.
        </p>

        <div className="mt-6 space-y-3">
          {MEETING_TYPES.map((type) => {
            const selected = selectedMeetingType === type.value;

            return (
              <button
                key={type.value}
                type="button"
                onClick={() => setSelectedMeetingType(type.value)}
                className={`w-full rounded-2xl border p-4 text-left transition-all duration-300 ${
                  selected
                    ? 'border-cyan-400 bg-cyan-500/20 shadow-lg shadow-cyan-500/20'
                    : 'border-white/10 bg-white/5 hover:border-cyan-300 hover:bg-white/10'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-3">
                    <span className="text-xl">{type.icon}</span>
                    <div>
                      <h4 className="font-semibold text-white">{type.label}</h4>
                      <p className="mt-1 text-xs text-slate-300">
                        {type.description}
                      </p>
                    </div>
                  </div>

                  {selected && (
                    <div className="rounded-full bg-cyan-400 px-2 py-1 text-xs font-bold text-slate-950">
                      ✓
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
