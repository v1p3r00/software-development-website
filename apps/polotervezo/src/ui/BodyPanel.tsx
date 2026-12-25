import { BUILD_KEYS, BUILDS, FIGURE_KEYS, FIGURES, hasKeys, SHAPE_GROUPS, withKeys } from '../controls';
import { DEFAULT_BODY, type BodyParams, type MeasureKey } from '../engine/human';
import { EYES, HAIR_COLORS, HAIRS, SKINS } from '../engine/looks';
import { num } from '../i18n';
import { Button, Chips, Disclosure, Field, NumberField, Section, Segmented, Slider, Swatches } from './kit';
import type { PanelProps } from './panel';

const GROUPS: { id: 'torso' | 'arms' | 'legs'; keys: MeasureKey[] }[] = [
  { id: 'torso', keys: ['chest', 'waist', 'hips', 'shoulder', 'neck', 'torso', 'waistToHip'] },
  { id: 'arms', keys: ['bicep', 'wrist', 'upperArm', 'lowerArm'] },
  { id: 'legs', keys: ['thigh', 'knee', 'calf', 'ankle', 'upperLeg', 'lowerLeg'] },
];
const pct = (v: number) => `${Math.round(v * 100)}%`;
const signedPct = (v: number) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.round(Math.abs(v) * 100)}`;

export function BodyPanel({ state, set, t, lang, measures, kgRange }: PanelProps & { kgRange: [number, number] }) {
  const { body, look } = state;
  const b = t.body;
  const up = (p: Partial<BodyParams>) => set('body', p);
  const female = body.gender < 0.5;

  const builds = BUILDS[female ? 'f' : 'm'];
  const figures = FIGURES[female ? 'f' : 'm'];
  // a build counts as chosen while its mass, muscle and sliders stand; a typed weight takes its place
  const build = body.kg === null ? builds.find((p) => p.muscle === body.muscle && p.weight === body.weight && hasKeys(body.mods, BUILD_KEYS, p.mods)) : undefined;
  const figure = figures.find((p) => hasKeys(body.mods, FIGURE_KEYS, p.mods));

  const setSex = (g: number) => {
    // an untouched height or haircut follows the usual one of the chosen sex
    const from = female ? 166 : 178;
    const to = g < 0.5 ? 166 : 178;
    // a chosen build or figure goes over to the other sex's one of the same name, or to its usual one
    const sex = g < 0.5 ? 'f' : 'm';
    const next: Partial<BodyParams> = { gender: g, height: body.height === from ? to : body.height };
    let mods = body.mods;
    if (sex !== (female ? 'f' : 'm')) {
      if (build) {
        const b2 = BUILDS[sex].find((x) => x.id === build.id) ?? BUILDS[sex].find((x) => x.id === 'average')!;
        Object.assign(next, { muscle: b2.muscle, weight: b2.weight });
        mods = withKeys(mods, BUILD_KEYS, b2.mods);
      }
      mods = withKeys(mods, FIGURE_KEYS, FIGURES[sex].find((x) => x.id === figure?.id)?.mods ?? {});
      next.mods = mods;
    }
    up(next);
    if (g < 0.5 && look.hair === 'short01') set('look', { hair: 'long01' });
    if (g >= 0.5 && look.hair === 'long01') set('look', { hair: 'short01' });
  };
  const lock = (key: MeasureKey, v: number) => up({ locks: { ...body.locks, [key]: Math.round(v * 10) / 10 } });
  const unlock = (key: MeasureKey) => {
    const locks = { ...body.locks };
    delete locks[key];
    up({ locks });
  };
  const setMod = (name: string, v: number) => {
    const mods = { ...body.mods };
    if (Math.abs(v) < 0.005) delete mods[name];
    else mods[name] = v;
    up({ mods });
  };
  const locked = Object.keys(body.locks).length;
  const kg = body.kg ?? measures.kg;

  return (
    <>
      <Section title={b.basics}>
        <Segmented label={b.sex} value={female ? 'f' : 'm'} options={[{ value: 'f', label: b.female }, { value: 'm', label: b.male }]} onChange={(v) => setSex(v === 'f' ? 0 : 1)} />
        <Slider id="age" label={b.age} value={body.age} min={18} max={90} unit={b.years} onChange={(age) => up({ age })} />
        <Slider id="height" label={b.height} value={body.height} min={140} max={210} unit="cm" onChange={(height) => up({ height })} />
        <Slider id="kg" label={b.weight} value={kg} min={Math.ceil(kgRange[0])} max={Math.floor(kgRange[1])} step={0.5} digits={1} unit="kg" onChange={(v) => up({ kg: v })} />
        <Slider id="muscle" label={b.muscle} value={body.muscle} min={0} max={1} step={0.01} format={pct} onChange={(muscle) => up({ muscle })} />
        <div className="stat-line">
          <span>BMI</span>
          <strong className="num">{num(lang, measures.bmi)}</strong>
        </div>
      </Section>

      <Section title={b.type} hint={locked ? b.typeLocked : undefined}>
        <Field label={b.build}>
          <Chips
            label={b.build}
            value={build?.id ?? null}
            options={builds.map((p) => ({ value: p.id, label: p.name[lang] }))}
            onChange={(id) => {
              const p = builds.find((x) => x.id === id)!;
              up({ kg: null, muscle: p.muscle, weight: p.weight, mods: withKeys(body.mods, BUILD_KEYS, p.mods) });
            }}
          />
        </Field>
        <Field label={b.figure}>
          <Chips
            label={b.figure}
            value={figure?.id ?? null}
            options={figures.map((p) => ({ value: p.id, label: p.name[lang] }))}
            onChange={(id) => up({ mods: withKeys(body.mods, FIGURE_KEYS, figures.find((x) => x.id === id)!.mods) })}
          />
        </Field>
      </Section>

      <Section title={b.measures} hint={b.measuresHint} action={locked > 0 && <Button kind="quiet" onClick={() => up({ locks: {} })}>{`${b.release} (${locked})`}</Button>}>
        <div>
          {GROUPS.map((g) => {
            const n = g.keys.filter((k) => body.locks[k] !== undefined).length;
            return (
              <Disclosure key={g.id} title={b.groups[g.id]} open={g.id === 'torso'} aside={n > 0 && <span className="count num">{n}</span>}>
                <div className="rows">
                  {g.keys.map((key) => {
                    const v = measures[key];
                    const want = body.locks[key];
                    const set_ = want !== undefined;
                    const off = set_ && Math.abs(want - v) > 0.6;
                    const [label, sub] = b.keys[key];
                    return (
                      <NumberField
                        key={key}
                        id={`m-${key}`}
                        label={label}
                        sub={off ? b.offTarget(num(lang, want)) : sub}
                        value={v}
                        min={v * 0.65}
                        max={v * 1.35}
                        set={set_}
                        onCommit={(x) => lock(key, x)}
                        aside={set_ ? { icon: 'lock', label: `${label}: ${b.unlock}`, onClick: () => unlock(key) } : { icon: 'unlock', label: `${label}: ${b.lock}`, onClick: () => lock(key, v) }}
                      />
                    );
                  })}
                </div>
              </Disclosure>
            );
          })}
        </div>
        <dl className="stats" aria-label={b.derived}>
          {([[b.belly, measures.belly, 'cm'], [b.inseam, measures.inseam, 'cm'], [b.arm, measures.arm, 'cm'], [b.weight, measures.kg, 'kg'], ['BMI', measures.bmi, '']] as const).map(([k, v, u]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd className="num">
                {num(lang, v)} {u && <small>{u}</small>}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title={b.shape} hint={b.shapeHint} action={Object.keys(body.mods).length > 0 && <Button kind="quiet" onClick={() => up({ mods: {} })}>{b.clear}</Button>}>
        <div>
          {SHAPE_GROUPS.filter((g) => !g.women || female).map((g) => {
            const n = g.items.filter((i) => body.mods[i.mod]).length;
            return (
              <Disclosure key={g.id} title={g.name[lang]} aside={n > 0 && <span className="count num">{n}</span>}>
                {g.women && (
                  <>
                    <Slider id="cup" label={b.cup} value={body.cup} min={0} max={1} step={0.01} format={pct} onChange={(cup) => up({ cup })} />
                    <Slider id="firmness" label={b.firmness} value={body.firmness} min={0} max={1} step={0.01} format={pct} onChange={(firmness) => up({ firmness })} />
                  </>
                )}
                {g.items.map((i) => (
                  <Slider key={i.mod} id={i.mod} label={i.name[lang]} value={body.mods[i.mod] ?? 0} min={i.oneWay ? 0 : -1} max={1} step={0.05} center={!i.oneWay} format={i.oneWay ? pct : signedPct} onChange={(v) => setMod(i.mod, v)} />
                ))}
              </Disclosure>
            );
          })}
          <Disclosure title={b.advanced}>
            <Slider id="gender" label={b.sexFine} value={body.gender} min={0} max={1} step={0.01} format={pct} onChange={(gender) => up({ gender })} />
            <p className="k-note">{b.heritage}</p>
            {(['african', 'asian', 'caucasian'] as const).map((k) => (
              <Slider key={k} id={k} label={b[k]} value={body[k]} min={0} max={1} step={0.01} format={pct} onChange={(v) => up({ [k]: v })} />
            ))}
          </Disclosure>
        </div>
      </Section>

      <Section title={b.look}>
        <Field label={b.skin} value={SKINS.find((s) => s.id === look.skin)?.name[lang]}>
          <Swatches label={b.skin} custom={false} value={SKINS.find((s) => s.id === look.skin)?.color ?? ''} colors={SKINS.map((s) => s.color)} onChange={(c) => set('look', { skin: SKINS.find((s) => s.color === c)!.id })} />
        </Field>
        <Field label={b.hair}>
          <Chips label={b.hair} value={look.hair} options={HAIRS.map((h) => ({ value: h.id, label: h.name[lang] }))} onChange={(hair) => set('look', { hair })} />
        </Field>
        {look.hair !== 'none' && (
          <Field label={b.hairColor}>
            <Swatches label={b.hairColor} value={look.hairColor} colors={HAIR_COLORS} onChange={(hairColor) => set('look', { hairColor })} />
          </Field>
        )}
        <Field label={b.eyes} value={EYES.find((e) => e.id === look.eyes)?.name[lang]}>
          <Swatches label={b.eyes} custom={false} value={EYES.find((e) => e.id === look.eyes)?.color ?? ''} colors={EYES.map((e) => e.color)} onChange={(c) => set('look', { eyes: EYES.find((e) => e.color === c)!.id })} />
        </Field>
      </Section>

        <div className="panel-end">
          <Button icon="reset" onClick={() => set('body', { ...DEFAULT_BODY, gender: female ? 0 : 1, height: female ? 166 : 178, mods: {}, locks: {} })}>
            {b.reset}
          </Button>
        </div>
    </>
  );
}
