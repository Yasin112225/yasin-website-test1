import { useLang } from '../../i18n/LanguageContext'

/** Small chrome shell used for every product mockup. */
function Frame({ title, children, className = '' }) {
  return (
    <div className={`overflow-hidden border border-line bg-[#0b0b0b] ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line bg-[#0e0e0e] px-3.5 py-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2e2e2e]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#2e2e2e]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#2e2e2e]" />
        <span className="ms-3 truncate font-body text-[0.52rem] uppercase tracking-[0.14em] text-[#828282]" dir="ltr">
          {title}
        </span>
      </div>
      {children}
    </div>
  )
}

function Tile({ label, value, delta, accent = false }) {
  return (
    <div className="border border-line/80 bg-[#101010] p-3">
      <p className="font-body text-[0.5rem] uppercase tracking-[0.12em] text-[#828282]">{label}</p>
      <p className={`mt-1.5 font-display text-lg font-medium tabular-nums leading-none ${accent ? 'text-accent' : 'text-paper'}`} dir="ltr">
        {value}
      </p>
      {delta ? (
        <p className="mt-1.5 font-body text-[0.48rem] tabular-nums text-[#828282]" dir="ltr">
          {delta}
        </p>
      ) : null}
    </div>
  )
}

function LineChart({ points = '0,58 22,46 44,52 66,33 88,38 110,22 132,27 154,12 176,18 198,6', height = 84 }) {
  return (
    <svg viewBox="0 0 200 84" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="screen-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E32736" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#E32736" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[14, 36, 58, 80].map((y) => (
        <line key={y} x1="0" y1={y} x2="200" y2={y} stroke="#1e1e1e" strokeWidth="0.4" />
      ))}
      <polygon points={`0,84 ${points} 200,84`} fill="url(#screen-fill)" />
      <polyline points={points} fill="none" stroke="#E32736" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
      <polyline
        points="0,70 22,64 44,66 66,58 88,60 110,48 132,52 154,40 176,44 198,30"
        fill="none"
        stroke="#7f7f7f"
        strokeWidth="0.8"
        strokeDasharray="2 2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

function Bars({ values = [38, 62, 45, 78, 54, 88, 70, 96, 64, 80] }) {
  return (
    <div className="flex h-20 items-end gap-1.5" aria-hidden="true">
      {values.map((value, index) => (
        <span
          key={index}
          className={index === values.length - 2 ? 'flex-1 bg-accent' : 'flex-1 bg-[#2b2b2b]'}
          style={{ height: `${value}%` }}
        />
      ))}
    </div>
  )
}

const screens = {
  atlas: ({ loc }) => (
    <div className="grid gap-4 sm:grid-cols-5">
      <Frame title="atlas / semantic layer" className="sm:col-span-3">
        <div className="space-y-4 p-4 sm:p-5">
          <div className="grid grid-cols-3 gap-2">
            <Tile label={loc({ en: 'Events', fa: 'رویداد' })} value="2.4M" delta="+12.4%" />
            <Tile label={loc({ en: 'Metrics', fa: 'متریک' })} value="318" delta="v41" />
            <Tile label="P95" value="41ms" accent />
          </div>
          <div className="h-24 border border-line/70 bg-[#0e0e0e] p-2">
            <LineChart />
          </div>
          <div className="space-y-1.5">
            {[
              ['revenue.net', 'USD', '1,284,900'],
              ['orders.active', 'COUNT', '38,412'],
              ['retention.d30', 'RATIO', '0.42'],
            ].map(([name, type, value]) => (
              <div key={name} className="flex items-center justify-between border-b border-line/50 pb-1.5 font-body text-[0.55rem]" dir="ltr">
                <span className="text-[#8a8a8a]">{name}</span>
                <span className="flex items-center gap-3">
                  <span className="text-[#7f7f7f]">{type}</span>
                  <span className="tabular-nums text-paper">{value}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </Frame>
      <div className="space-y-3 sm:col-span-2">
        <Frame title="lineage">
          <div className="space-y-2.5 p-4" dir="ltr">
            {[
              ['events.raw', 0],
              ['orders.clean', 1],
              ['revenue.daily', 2],
              ['rev.net.v4', 3],
            ].map(([label, depth]) => (
              <div key={label} className="flex items-center gap-2 font-body text-[0.52rem]" style={{ paddingInlineStart: `${depth * 10}px` }}>
                <span className={`h-1 w-1 rounded-full ${depth === 3 ? 'bg-accent' : 'bg-[#3c3c3c]'}`} />
                <span className={depth === 3 ? 'text-accent' : 'text-[#8a8a8a]'}>{label}</span>
              </div>
            ))}
            <div className="mt-3 border-t border-line pt-3 font-body text-[0.48rem] text-[#7f7f7f]">
              policy: finance.read → row_filter(country)
            </div>
          </div>
        </Frame>
        <div className="border border-line bg-[#101010] p-4">
          <Bars />
          <p className="mt-3 font-body text-[0.48rem] uppercase tracking-[0.12em] text-[#828282]">query volume / 24h</p>
        </div>
      </div>
    </div>
  ),

  ledger: ({ loc }) => (
    <div className="grid gap-4 sm:grid-cols-5">
      <Frame title="ledger / accounts" className="sm:col-span-3">
        <div className="p-4 sm:p-5">
          <div className="flex items-end justify-between border-b border-line pb-3">
            <div>
              <p className="font-body text-[0.5rem] uppercase tracking-[0.12em] text-[#828282]">{loc({ en: 'Merchant balance', fa: 'مانده فروشنده' })}</p>
              <p className="mt-1 font-display text-2xl font-medium tabular-nums text-paper" dir="ltr">
                $ 482,910.24
              </p>
            </div>
            <span className="border border-accent/40 px-2 py-1 font-body text-[0.48rem] uppercase tracking-[0.1em] text-accent">
              {loc({ en: 'Live', fa: 'زنده' })}
            </span>
          </div>

          <div className="mt-3 divide-y divide-line/60" dir="ltr">
            {[
              ['TX-8842', 'AUTHORISATION', '+ 240.00', 'settled'],
              ['TX-8841', 'FEE', '− 7.20', 'settled'],
              ['TX-8839', 'REFUND', '− 1,180.00', 'pending'],
              ['TX-8836', 'TRANSFER', '+ 12,400.00', 'settled'],
            ].map(([id, kind, amount, status]) => (
              <div key={id} className="grid grid-cols-[1fr_auto_auto] items-center gap-3 py-2.5 font-body text-[0.55rem]">
                <span className="flex items-center gap-2">
                  <span className={`h-1 w-1 rounded-full ${status === 'settled' ? 'bg-[#7f7f7f]' : 'bg-accent'}`} />
                  <span className="text-paper">{id}</span>
                  <span className="hidden text-[#7f7f7f] sm:inline">{kind}</span>
                </span>
                <span className="tabular-nums text-[#a9a9a9]">{amount}</span>
                <span className={status === 'settled' ? 'text-[0.48rem] text-[#858585]' : 'text-[0.48rem] text-accent'}>
                  {status === 'settled' ? loc({ en: 'SETTLED', fa: 'تسویه‌شده' }) : loc({ en: 'PENDING', fa: 'در انتظار' })}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Frame>

      <div className="space-y-3 sm:col-span-2">
        <Frame title="reconciliation">
          <div className="p-4">
            <p className="font-body text-[0.5rem] uppercase tracking-[0.12em] text-[#828282]">
              {loc({ en: 'Unmatched', fa: 'تطبیق‌نشده' })}
            </p>
            <p className="mt-1 font-display text-3xl font-medium tabular-nums text-accent" dir="ltr">
              07
            </p>
            <div className="mt-4 space-y-2">
              {['PSP-2041', 'PSP-2038', 'PSP-2031'].map((id, index) => (
                <div key={id} className="flex items-center justify-between border border-line/70 px-2.5 py-2 font-body text-[0.5rem]" dir="ltr">
                  <span className="text-[#9a9a9a]">{id}</span>
                  <span className="text-[#858585]">{index === 0 ? 'suggested' : 'review'}</span>
                </div>
              ))}
            </div>
          </div>
        </Frame>
        <div className="border border-line bg-[#101010] p-4">
          <div className="flex justify-between font-body text-[0.48rem] uppercase tracking-[0.1em] text-[#828282]">
            <span>USD</span>
            <span>EUR</span>
            <span>AED</span>
          </div>
          <div className="mt-3 space-y-2">
            {[72, 48, 26].map((width, index) => (
              <div key={index} className="h-1.5 w-full bg-[#1c1c1c]">
                <div className={`h-full ${index === 0 ? 'bg-accent' : 'bg-[#454545]'}`} style={{ width: `${width}%` }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  ),

  orbit: ({ loc }) => (
    <div className="grid gap-4 sm:grid-cols-5">
      <div className="space-y-3 sm:col-span-2">
        <Frame title="orbit / account">
          <div className="p-4">
            <div className="mx-auto flex h-24 w-full max-w-[13rem] flex-col justify-between border border-line bg-gradient-to-br from-[#171717] to-[#0c0c0c] p-3">
              <div className="flex items-center justify-between">
                <span className="font-display text-[0.6rem] font-bold tracking-[0.25em] text-paper">YASIN</span>
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </div>
              <div>
                <p className="font-body text-[0.45rem] uppercase tracking-[0.1em] text-[#858585]">SMART ACCOUNT</p>
                <p className="mt-1 font-body text-[0.55rem] tabular-nums text-[#b9b9b9]" dir="ltr">
                  0x7a4c ···· 9f21
                </p>
              </div>
            </div>
            <div className="mt-4 space-y-1.5 font-body text-[0.5rem]" dir="ltr">
              <div className="flex justify-between text-[#858585]">
                <span>gas sponsored</span>
                <span className="text-paper">1,204 ops</span>
              </div>
              <div className="flex justify-between text-[#858585]">
                <span>recovery</span>
                <span className="text-paper">2 guardians</span>
              </div>
            </div>
          </div>
        </Frame>
      </div>

      <Frame title="indexed activity" className="sm:col-span-3">
        <div className="p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <p className="font-body text-[0.5rem] uppercase tracking-[0.12em] text-[#828282]">
              {loc({ en: 'Chain activity', fa: 'فعالیت زنجیره' })}
            </p>
            <span className="font-body text-[0.48rem] text-[#7f7f7f]" dir="ltr">
              block 21,884,102
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {[
              ['0x91f2…c04a', 'mint', 'confirmed'],
              ['0x3ab8…77de', 'transfer', 'confirmed'],
              ['0x0c77…1ea9', 'swap', 'pending'],
              ['0x54d1…88b3', 'session key', 'confirmed'],
            ].map(([hash, kind, status]) => (
              <div key={hash} className="flex items-center justify-between gap-3 border-b border-line/60 pb-2.5 font-body text-[0.54rem]" dir="ltr">
                <span className="text-[#a5a5a5]">{hash}</span>
                <span className="text-[#858585]">{kind}</span>
                <span className={status === 'pending' ? 'text-accent' : 'text-[#828282]'}>
                  {status === 'pending' ? loc({ en: 'PENDING', fa: 'در انتظار' }) : loc({ en: 'OK', fa: 'تأیید' })}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 h-16 border border-line/70 bg-[#0e0e0e] p-2">
            <LineChart height={60} points="0,50 22,44 44,48 66,30 88,36 110,20 132,26 154,14 176,18 198,8" />
          </div>
        </div>
      </Frame>
    </div>
  ),

  signal: ({ loc }) => (
    <div className="grid gap-4 sm:grid-cols-5">
      <Frame title="signal / fleet" className="sm:col-span-3">
        <div className="p-4 sm:p-5">
          <div className="grid grid-cols-3 gap-2">
            <Tile label={loc({ en: 'Online', fa: 'آنلاین' })} value="1,842" />
            <Tile label={loc({ en: 'Updates', fa: 'به‌روزرسانی' })} value="3" accent />
            <Tile label="ALERTS" value="0" />
          </div>
          <div className="mt-4 space-y-2" dir="ltr">
            {[
              ['LENS-0421', '2.4.1', 'online'],
              ['LENS-0422', '2.4.1', 'online'],
              ['LENS-0423', '2.3.9', 'offline'],
              ['LENS-0424', '2.4.1', 'updating'],
            ].map(([id, version, state]) => (
              <div key={id} className="grid grid-cols-[1fr_auto_auto] items-center gap-3 border-b border-line/60 pb-2 font-body text-[0.54rem]">
                <span className="flex items-center gap-2 text-[#9d9d9d]">
                  <span
                    className={`h-1 w-1 rounded-full ${
                      state === 'online' ? 'bg-[#8a8a8a]' : state === 'updating' ? 'bg-accent' : 'bg-[#3a3a3a]'
                    }`}
                  />
                  {id}
                </span>
                <span className="text-[#858585]">{version}</span>
                <span className="w-14 text-end text-[0.46rem] uppercase tracking-[0.08em] text-[#858585]">
                  {state === 'online'
                    ? loc({ en: 'ONLINE', fa: 'آنلاین' })
                    : state === 'updating'
                      ? loc({ en: 'UPDATING', fa: 'به‌روزرسانی' })
                      : loc({ en: 'OFFLINE', fa: 'آفلاین' })}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Frame>

      <div className="space-y-3 sm:col-span-2">
        <Frame title="rollout / 2.4.1">
          <div className="p-4">
            <div className="flex justify-between font-body text-[0.5rem] text-[#858585]">
              <span>{loc({ en: 'Canary cohort', fa: 'گروه آزمایشی' })}</span>
              <span className="tabular-nums text-paper" dir="ltr">
                84%
              </span>
            </div>
            <div className="mt-2 h-1 w-full bg-[#1e1e1e]">
              <div className="h-full w-[84%] bg-accent" />
            </div>
            <div className="mt-4 space-y-2 font-body text-[0.5rem]" dir="ltr">
              {['cohort_a', 'cohort_b', 'cohort_c'].map((cohort, index) => (
                <div key={cohort} className="flex items-center justify-between">
                  <span className="text-[#7a7a7a]">{cohort}</span>
                  <span className={index < 2 ? 'text-[#a9a9a9]' : 'text-[#7f7f7f]'}>
                    {index < 2 ? 'complete' : 'queued'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Frame>
        <div className="border border-line bg-[#101010] p-4">
          <p className="font-body text-[0.48rem] uppercase tracking-[0.12em] text-[#828282]">telemetry / 7d</p>
          <div className="mt-3 flex h-14 items-end gap-1" aria-hidden="true">
            {[42, 58, 48, 72, 64, 84, 76, 92, 70, 88, 60, 78].map((height, index) => (
              <span key={index} className={index === 9 ? 'flex-1 bg-accent' : 'flex-1 bg-[#2a2a2a]'} style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  ),
}

export default function PlatformScreens({ platform }) {
  const { loc } = useLang()
  const render = screens[platform.slug]
  if (!render) return null
  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute -inset-x-8 -inset-y-10 -z-10 opacity-60 blur-2xl"
        style={{ background: `radial-gradient(50% 50% at 50% 50%, ${platform.accent}22, transparent 70%)` }}
        aria-hidden="true"
      />
      {render({ loc })}
      <p className="mt-4 text-end font-body text-[0.55rem] uppercase tracking-[0.12em] text-[#7f7f7f]">
        {loc({ en: 'Interface mockup — demonstration data', fa: 'نمای رابط — داده نمایشی' })}
      </p>
    </div>
  )
}
