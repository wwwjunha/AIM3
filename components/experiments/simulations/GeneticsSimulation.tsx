import { GeneticsResult } from "@/lib/simulation-utils";

type GeneticsSimulationProps = {
  result: GeneticsResult;
  experimentId?: string;
  displayTitle?: string;
};

export function GeneticsSimulation({ result, experimentId, displayTitle }: GeneticsSimulationProps) {
  const dominant = result.phenotypeRatio[0]?.value ?? 0;
  const recessive = result.phenotypeRatio[1]?.value ?? 0;
  const isRabbit = experimentId === "rabbit-genetics";

  return (
    <div className="space-y-6">
      <div className="simulation-stage border border-slategold/20 p-5">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-sm text-white/55">{isRabbit ? "토끼 유전 매트릭스" : "퍼넷 사각형"}</p>
            <h3 className="mt-1 text-lg font-semibold text-white">{displayTitle ?? `${result.parentA} × ${result.parentB}`}</h3>
          </div>
          <p className="text-sm text-goldsoft">{result.traitLabel}</p>
        </div>

        <div className="grid grid-cols-[80px_repeat(2,minmax(0,1fr))] gap-2">
          <div className="depth-panel rounded-xl p-3 text-center text-sm text-white/60">×</div>
          {result.gametesB.map((gamete, index) => (
            <div key={`b-${index}`} className={`depth-panel rounded-xl p-3 text-center text-sm font-semibold ${isRabbit ? "text-sky-200" : "text-goldsoft"}`}>
              {gamete}
            </div>
          ))}
          {result.punnettSquare.map((row, rowIndex) => (
            <div key={`row-${rowIndex}`} className="contents">
              <div className={`depth-panel rounded-xl p-3 text-center text-sm font-semibold ${isRabbit ? "text-sky-200" : "text-goldsoft"}`}>
                {result.gametesA[rowIndex]}
              </div>
              {row.map((cell, colIndex) => (
                <div
                  key={`cell-${rowIndex}-${colIndex}`}
                  className={`shine-sweep relative rounded-xl border p-4 text-center text-base font-semibold text-white shadow-[0_16px_35px_rgba(0,0,0,0.22)] ${
                    isRabbit
                      ? "border-sky-200/20 bg-gradient-to-br from-sky-300/12 to-black/18"
                      : "border-slategold/20 bg-gradient-to-br from-slategold/16 to-black/18"
                  }`}
                >
                  {cell}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="depth-panel rounded-3xl p-5">
          <h3 className="text-lg font-semibold text-white">유전자형 비율</h3>
          <div className="mt-4 space-y-3">
            {result.genotypeRatio.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-black/25 p-4">
                <p className="text-sm text-white/60">{item.label}</p>
                <p className="mt-1 text-xl font-semibold text-white">{item.value}%</p>
              </div>
            ))}
          </div>
        </div>

        <div className="depth-panel rounded-3xl p-5">
          <h3 className="text-lg font-semibold text-white">{isRabbit ? "털색 표현형 비율" : "표현형 비율"}</h3>
          <div className="mt-4 space-y-4">
            <div>
              <div className="mb-2 flex justify-between text-sm text-white/65">
                <span>{result.phenotypeRatio[0]?.label}</span>
                <span>{dominant}%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-white/10">
                <div className={`h-full rounded-full bg-gradient-to-r ${isRabbit ? "from-sky-300 to-indigo-500" : "from-goldsoft to-[#a57226]"}`} style={{ width: `${dominant}%` }} />
              </div>
            </div>
            <div>
              <div className="mb-2 flex justify-between text-sm text-white/65">
                <span>{result.phenotypeRatio[1]?.label}</span>
                <span>{recessive}%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-white/80 to-slate-400" style={{ width: `${recessive}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
