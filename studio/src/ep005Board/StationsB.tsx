import React from 'react';
import {Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CrimsonBoardStation} from '../kit/InfiniteBoard';
import {C, FONT_BODY, FONT_HEAD, FONT_MONO} from '../theme';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/**
 * Stations 9–16 of EP005-Board (3:16.6 -> 7:47.5 | Frames 5898 -> 14027)
 */
export const Ep005StationsB: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Station 9 (5898..6796)
  const yieldPct = Math.round(interpolate(frame, [6380, 6670], [94, 18], clamp));
  const wireCut = interpolate(frame, [6696, 6760], [0, 1], clamp);

  // Station 10 (6796..7877)
  const hl1 = interpolate(frame, [7460, 7540], [0, 100], clamp);
  const hl2 = interpolate(frame, [7610, 7680], [0, 100], clamp);
  const hl3 = interpolate(frame, [7695, 7800], [0, 100], clamp);

  // Station 11 (7877..8676)
  const countdown = Math.max(0, Math.round(interpolate(frame, [7950, 8290], [150, 1], clamp)));
  const ndaaPop = spring({frame: frame - 8320, fps, config: {damping: 12, stiffness: 180}});

  // Station 12 (8676..9676)
  const barG = spring({frame: frame - 8790, fps, config: {damping: 14, stiffness: 85}});
  const jpmPop = spring({frame: frame - 9360, fps, config: {damping: 12, stiffness: 110}});

  // Station 13 (9676..11241)
  const showShields = frame >= 10820;
  const s1Pop = spring({frame: frame - 10900, fps, config: {damping: 12, stiffness: 150}});
  const s2Pop = spring({frame: frame - 11080, fps, config: {damping: 12, stiffness: 150}});

  // Station 14 (11241..12582)
  const smeePop = spring({frame: frame - 11920, fps, config: {damping: 12, stiffness: 120}});
  const rdPop = spring({frame: frame - 12215, fps, config: {damping: 12, stiffness: 120}});

  // Station 15 (12582..13674)
  const p1 = spring({frame: frame - 12730, fps, config: {damping: 14, stiffness: 120}});
  const p2 = spring({frame: frame - 13030, fps, config: {damping: 14, stiffness: 120}});
  const p3 = spring({frame: frame - 13270, fps, config: {damping: 14, stiffness: 120}});

  // Station 16 (13674..14027)
  const wrenchAngle = interpolate(frame, [13860, 13960], [-36, 0], {
    ...clamp,
    easing: Easing.out(Easing.back(1.2)),
  });

  return (
    <>
      {/* STATION 9: (0, 2950) Chinese Cleanrooms + Bolted Scanners + Cut Wire */}
      <CrimsonBoardStation x={0} y={2950} width={1740} height={760} rotation={-0.4} mountFrom={5780} mountTo={6910}>
        <div style={{width: '100%', height: '100%', position: 'relative', border: `3px solid ${C.crimson}`, overflow: 'hidden', boxShadow: '0 28px 65px rgba(0,0,0,0.85)'}}>
          <Img src={staticFile('assets/ep005/board/china_chip_fab_cleanroom.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.38)'}} />
          <div style={{position: 'absolute', inset: '34px 44px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <div>
                <span style={{background: C.crimson, color: C.paper, padding: '5px 14px', fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700}}>INSIDE CHINESE CLEANROOMS</span>
                <div style={{fontFamily: FONT_HEAD, fontSize: 48, color: C.paper, marginTop: 6}}>THEY AREN’T SIMPLE KITCHEN TOASTERS</div>
              </div>
              <div style={{background: yieldPct < 50 ? 'rgba(200,20,30,0.28)' : 'rgba(14,14,14,0.85)', border: `3px solid ${C.crimson}`, padding: '12px 24px', textAlign: 'center'}}>
                <div style={{fontFamily: FONT_MONO, fontSize: 13, color: C.paper, fontWeight: 700}}>WAFER OUTPUT</div>
                <div style={{fontFamily: FONT_HEAD, fontSize: 46, color: yieldPct < 50 ? C.crimson : C.paper}}>{yieldPct}%</div>
              </div>
            </div>

            <div style={{display: 'flex', gap: 22}}>
              {[
                {m: '± NANOMETERS', t: 'MIRRORS DRIFT', d: 'Optics lose alignment under heat.', on: 6125},
                {m: 'BURN PARTS', t: 'LASER CHAMBERS', d: 'Cavities require OEM spares.', on: 6190},
                {m: 'CALIBRATION + SW', t: 'WATER STAGES', d: 'Need constant ASML engineers.', on: 6258},
              ].map((c, idx) => (
                <div key={idx} style={{flex: 1, background: 'rgba(14,14,14,0.92)', border: `3px solid ${frame >= c.on ? C.crimson : '#333'}`, padding: 24}}>
                  <div style={{color: C.crimson, fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700}}>{c.m}</div>
                  <div style={{color: C.paper, fontFamily: FONT_HEAD, fontSize: 32, marginTop: 6}}>{c.t}</div>
                  <div style={{color: C.grey, fontFamily: FONT_BODY, fontSize: 18, marginTop: 8}}>{c.d}</div>
                </div>
              ))}
            </div>

            <div style={{background: 'rgba(14,14,14,0.94)', border: '2px solid #444', padding: '20px 30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <span style={{fontFamily: FONT_HEAD, fontSize: 26, color: C.paper}}>ASML FIELD ENGINEERS & PARTS</span>
              <div style={{flex: 1, margin: '0 24px', height: 8, background: '#222', position: 'relative'}}>
                <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: wireCut > 0.3 ? '45%' : '100%', background: wireCut > 0.3 ? C.crimson : '#F5D000'}} />
                {wireCut > 0.3 && (
                  <div style={{position: 'absolute', left: '47%', top: -16, background: C.crimson, color: C.paper, padding: '4px 12px', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 15}}>
                    WIRE CUT BY MATCH ACT
                  </div>
                )}
              </div>
              <span style={{fontFamily: FONT_HEAD, fontSize: 26, color: wireCut > 0.3 ? C.crimson : C.paper}}>CHINESE FABS</span>
            </div>
          </div>
        </div>
      </CrimsonBoardStation>

      {/* STATION 10: (2300, 3050) April 2026 MATCH Act Bill */}
      <CrimsonBoardStation x={2300} y={3050} width={1740} height={760} rotation={0.5} mountFrom={6670} mountTo={7990}>
        <div style={{width: '100%', height: '100%', position: 'relative', border: `3px solid rgba(242,238,230,0.22)`, overflow: 'hidden', boxShadow: '0 28px 65px rgba(0,0,0,0.85)'}}>
          <Img src={staticFile('assets/ep005/board/us_congress_hearing_bill.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.34)'}} />
          <div style={{position: 'absolute', inset: '30px 40px', display: 'flex', gap: 30}}>
            <div style={{flex: 0.9, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
              <div>
                <span style={{background: C.crimson, color: C.paper, padding: '5px 12px', fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700}}>APRIL 2026 · U.S. CONGRESS</span>
                <div style={{fontFamily: FONT_HEAD, fontSize: 42, color: C.paper, marginTop: 8}}>TWO BILLS TO CLOSE EVERY BACK DOOR</div>
              </div>
              <div style={{background: 'rgba(14,14,14,0.92)', borderLeft: `5px solid ${C.crimson}`, padding: 18, display: 'flex', gap: 16, alignItems: 'center'}}>
                <Img src={staticFile('assets/ep005/photos/michael-baumgartner.jpg')} style={{width: 78, height: 78, objectFit: 'cover', border: `2px solid ${C.paper}`}} />
                <div>
                  <div style={{color: C.crimson, fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700}}>HOUSE · H.R. 8170</div>
                  <div style={{color: C.paper, fontFamily: FONT_HEAD, fontSize: 28}}>REP. MICHAEL BAUMGARTNER</div>
                </div>
              </div>
              <div style={{background: 'rgba(14,14,14,0.92)', borderLeft: `5px solid ${C.paper}`, padding: 18, display: 'flex', gap: 16, alignItems: 'center'}}>
                <Img src={staticFile('assets/ep005/photos/pete-ricketts.jpg')} style={{width: 78, height: 78, objectFit: 'cover', border: `2px solid ${C.paper}`}} />
                <div>
                  <div style={{color: C.grey, fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700}}>SENATE · S. 4281</div>
                  <div style={{color: C.paper, fontFamily: FONT_HEAD, fontSize: 28}}>SEN. PETE RICKETTS</div>
                </div>
              </div>
            </div>

            <div style={{flex: 1.1, background: C.paper, color: C.ink, border: `4px solid ${C.ink}`, padding: '34px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 24}}>
              <div style={{fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700, color: C.crimson}}>READ THE MATCH ACT TEXT</div>
              <div style={{fontFamily: FONT_BODY, fontSize: 25, fontWeight: 800, position: 'relative'}}>
                <span style={{position: 'absolute', left: 0, bottom: 2, height: 16, width: `${hl1}%`, background: '#F5D000'}} />
                <span style={{position: 'relative'}}>1. Names Chinese firms directly: SMIC & Huawei.</span>
              </div>
              <div style={{fontFamily: FONT_BODY, fontSize: 25, fontWeight: 800, position: 'relative'}}>
                <span style={{position: 'absolute', left: 0, bottom: 2, height: 16, width: `${hl2}%`, background: '#F5D000'}} />
                <span style={{position: 'relative'}}>2. Bans new DUV scanner sales.</span>
              </div>
              <div style={{fontFamily: FONT_BODY, fontSize: 25, fontWeight: 800, position: 'relative'}}>
                <span style={{position: 'absolute', left: 0, bottom: 2, height: 16, width: `${hl3}%`, background: '#F5D000'}} />
                <span style={{position: 'relative'}}>3. Cuts servicing, spare parts & software updates for tools already inside Chinese fabs.</span>
              </div>
            </div>
          </div>
        </div>
      </CrimsonBoardStation>

      {/* STATION 11: (4600, 2950) 150-Day Clock on NL & Japan + Dec NDAA */}
      <CrimsonBoardStation x={4600} y={2950} width={1740} height={760} rotation={-0.5} mountFrom={7750} mountTo={8790}>
        <div style={{width: '100%', height: '100%', background: '#0E0E12', border: `3px solid ${C.crimson}`, padding: '34px 42px', boxShadow: '0 28px 65px rgba(0,0,0,0.85)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
          <div style={{display: 'flex', gap: 32, alignItems: 'center', flex: 1}}>
            <div style={{flex: 0.95, background: '#15151A', border: `3px solid ${C.crimson}`, height: 420, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{color: C.grey, fontFamily: FONT_MONO, fontSize: 15, fontWeight: 700, letterSpacing: 3}}>CLOCK RATTLED EUROPE</div>
              <div style={{fontFamily: FONT_HEAD, fontSize: 180, color: C.crimson, lineHeight: 0.95}}>{countdown}</div>
              <div style={{fontFamily: FONT_HEAD, fontSize: 28, color: C.paper, letterSpacing: 3}}>DAYS TO MATCH U.S. RULES</div>
            </div>
            <div style={{flex: 1.1, display: 'flex', flexDirection: 'column', gap: 22}}>
              <div style={{background: '#16161C', borderLeft: `6px solid ${C.paper}`, padding: '24px 28px'}}>
                <div style={{color: C.grey, fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700}}>NETHERLANDS</div>
                <div style={{color: C.paper, fontFamily: FONT_HEAD, fontSize: 36}}>ASML (VELDHOVEN)</div>
                <div style={{color: C.grey, fontFamily: FONT_BODY, fontSize: 18, marginTop: 4}}>Match Washington’s restrictions or face unilateral U.S. penalties.</div>
              </div>
              <div style={{background: '#1C1416', borderLeft: `6px solid ${C.crimson}`, padding: '24px 28px'}}>
                <div style={{color: C.crimson, fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700}}>JAPAN</div>
                <div style={{color: C.paper, fontFamily: FONT_HEAD, fontSize: 36}}>JAPANESE TOOLMAKERS</div>
                <div style={{color: C.grey, fontFamily: FONT_BODY, fontSize: 18, marginTop: 4}}>Tokyo Electron & Nikon face the exact same 150-day ultimatum.</div>
              </div>
            </div>
          </div>

          <div style={{transform: `scale(${frame >= 8310 ? interpolate(ndaaPop, [0, 1], [1.15, 1]) : 1})`, background: C.paper, color: C.ink, border: `4px solid ${C.ink}`, padding: '18px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <span style={{fontFamily: FONT_HEAD, fontSize: 34}}>ATTACHED TO DECEMBER’S DEFENSE BUDGET (NDAA)</span>
            <span style={{background: C.crimson, color: C.paper, padding: '8px 16px', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 16}}>ALARMED BRUSSELS</span>
          </div>
        </div>
      </CrimsonBoardStation>

      {/* STATION 12: (6800, 3050) ASML 2025 Annual Report (€32.7B, €8.19B, JPMorgan -10%) */}
      <CrimsonBoardStation x={6800} y={3050} width={1740} height={760} rotation={0.4} mountFrom={8550} mountTo={9790}>
        <div style={{width: '100%', height: '100%', background: C.paper, color: C.ink, border: `4px solid ${C.ink}`, padding: '32px 42px', boxShadow: '0 28px 65px rgba(0,0,0,0.85)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div>
              <div style={{fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700, color: C.crimson, letterSpacing: 2}}>ASML 2025 ANNUAL REPORT</div>
              <div style={{fontFamily: FONT_HEAD, fontSize: 44}}>WHAT’S ON THE LINE: €8.19B SERVICING</div>
            </div>
            <div style={{background: C.ink, color: C.paper, padding: '10px 20px', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 18}}>~30% CHINA SHARE</div>
          </div>

          <div style={{display: 'flex', gap: 26}}>
            <div style={{flex: 1, background: '#E8E2D5', padding: 24, border: `2px solid ${C.ink}`}}>
              <div style={{fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700, color: '#6E6860'}}>2025 TOTAL NET SALES</div>
              <div style={{fontFamily: FONT_HEAD, fontSize: 64}}>€32.7B</div>
              <div style={{height: 24, background: '#CBC4B6', marginTop: 14, display: 'flex'}}>
                <div style={{width: `${70 * barG}%`, background: '#2E323B'}} />
                <div style={{width: `${30 * barG}%`, background: C.crimson}} />
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700, marginTop: 6}}>
                <span>ROW 70%</span>
                <span style={{color: C.crimson}}>CHINA ~30%</span>
              </div>
            </div>

            <div style={{flex: 1, background: '#FFF5D6', padding: 24, border: `3px solid ${C.ink}`}}>
              <div style={{fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700}}>INSTALLED BASE MANAGEMENT</div>
              <div style={{fontFamily: FONT_HEAD, fontSize: 64}}>€8.19B</div>
              <div style={{fontFamily: FONT_BODY, fontSize: 18, fontWeight: 700, marginTop: 10}}>Servicing & spare parts revenue in a single year.</div>
            </div>

            <div style={{flex: 1, background: '#FBE5E6', padding: 24, border: `3px solid ${C.crimson}`, opacity: Math.max(0.25, jpmPop)}}>
              <div style={{fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700, color: C.crimson}}>JPMORGAN ESTIMATE</div>
              <div style={{fontFamily: FONT_HEAD, fontSize: 64, color: C.crimson}}>-10%</div>
              <div style={{fontFamily: FONT_BODY, fontSize: 18, fontWeight: 700, marginTop: 10}}>2028 revenue drop if half of China DUV servicing disappears.</div>
            </div>
          </div>

          <div style={{background: '#E8E2D5', border: `2px solid ${C.ink}`, padding: '18px 26px', display: 'flex', flexDirection: 'column', gap: 12}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
              <div style={{width: 240, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 17}}>2028 Baseline Forecast</div>
              <div style={{flex: 1, height: 26, background: '#CBC4B6'}}><div style={{width: `${92 * barG}%`, height: '100%', background: '#2E323B'}} /></div>
              <div style={{width: 90, fontFamily: FONT_MONO, fontWeight: 700, textAlign: 'right'}}>100%</div>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
              <div style={{width: 240, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 17, color: C.crimson}}>Half China DUV Cut</div>
              <div style={{flex: 1, height: 26, background: '#CBC4B6'}}><div style={{width: `${82 * Math.max(0.2, jpmPop)}%`, height: '100%', background: C.crimson}} /></div>
              <div style={{width: 90, fontFamily: FONT_MONO, fontWeight: 700, color: C.crimson, textAlign: 'right'}}>-10% HIT</div>
            </div>
          </div>
        </div>
      </CrimsonBoardStation>

      {/* STATION 13: (6800, 4400) EU Solidarity & Legal Shields */}
      <CrimsonBoardStation x={6800} y={4400} width={1740} height={760} rotation={-0.5} mountFrom={9550} mountTo={11360}>
        <div style={{width: '100%', height: '100%', position: 'relative', border: `3px solid ${C.paper}`, overflow: 'hidden', boxShadow: '0 28px 65px rgba(0,0,0,0.85)'}}>
          <Img src={staticFile('assets/ep005/board/eu_brussels_council_flags.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.34)'}} />
          <div style={{position: 'absolute', inset: '34px 44px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
            <div>
              <span style={{background: C.crimson, color: C.paper, padding: '5px 14px', fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700}}>
                {showShields ? 'BRUSSELS’ TWO LEGAL SHIELDS' : 'MORE THAN A MONEY FIGHT · SOVEREIGNTY'}
              </span>
              <div style={{fontFamily: FONT_HEAD, fontSize: 48, color: C.paper, marginTop: 8}}>
                {showShields ? 'EUROPE’S RETALIATION ARSENAL' : '“WHO’S BOSS?” — FRANCE & GERMANY BACK THE HAGUE'}
              </div>
            </div>

            {!showShields ? (
              <div style={{display: 'flex', gap: 28}}>
                <div style={{flex: 1, background: 'rgba(14,14,14,0.92)', borderTop: `6px solid ${C.crimson}`, padding: 26, display: 'flex', gap: 18, alignItems: 'center'}}>
                  <Img src={staticFile('assets/ep005/photos/sjoerd-sjoerdsma.jpg')} style={{width: 96, height: 112, objectFit: 'cover', border: `2px solid ${C.paper}`}} />
                  <div>
                    <div style={{color: C.crimson, fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700}}>SJOERD SJOERDSMA · DUTCH PARLIAMENT</div>
                    <div style={{color: C.paper, fontFamily: FONT_BODY, fontSize: 23, fontWeight: 800, marginTop: 6}}>“Unacceptable — America feels jealousy toward Veldhoven.”</div>
                  </div>
                </div>
                <div style={{flex: 1, background: 'rgba(14,14,14,0.92)', borderTop: `6px solid ${C.paper}`, padding: 26, display: 'flex', gap: 18, alignItems: 'center'}}>
                  <Img src={staticFile('assets/ep005/photos/maros-sefcovic.jpg')} style={{width: 96, height: 112, objectFit: 'cover', border: `2px solid ${C.paper}`}} />
                  <div>
                    <div style={{color: C.grey, fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700}}>NOV 30 · FRANCE, GERMANY & ŠEFČOVIČ</div>
                    <div style={{color: C.paper, fontFamily: FONT_BODY, fontSize: 23, fontWeight: 800, marginTop: 6}}>“Europe’s rules work.” France warned of countermeasures.</div>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{display: 'flex', gap: 30}}>
                <div style={{flex: 1, background: 'rgba(14,14,18,0.94)', border: `3px solid ${C.paper}`, padding: 30, transform: `translateY(${interpolate(s1Pop, [0, 1], [45, 0])}px)`, opacity: Math.max(0.2, s1Pop)}}>
                  <div style={{color: C.grey, fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700}}>SHIELD 01</div>
                  <div style={{color: C.paper, fontFamily: FONT_HEAD, fontSize: 40, marginTop: 6}}>EU BLOCKING STATUTE</div>
                  <div style={{color: C.grey, fontFamily: FONT_BODY, fontSize: 21, marginTop: 12}}>Bars European companies from obeying foreign extraterritorial sanctions.</div>
                </div>
                <div style={{flex: 1, background: 'rgba(26,12,14,0.94)', border: `3px solid ${C.crimson}`, padding: 30, transform: `translateY(${interpolate(s2Pop, [0, 1], [45, 0])}px)`, opacity: Math.max(0.2, s2Pop)}}>
                  <div style={{color: C.crimson, fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700}}>SHIELD 02</div>
                  <div style={{color: C.paper, fontFamily: FONT_HEAD, fontSize: 40, marginTop: 6}}>ANTI-COERCION INSTRUMENT</div>
                  <div style={{color: C.grey, fontFamily: FONT_BODY, fontSize: 21, marginTop: 12}}>Lets Europe answer back with tariffs or U.S. market limits.</div>
                </div>
              </div>
            )}
            <div />
          </div>
        </div>
      </CrimsonBoardStation>

      {/* STATION 14: (4500, 4450) Washington vs. Veldhoven */}
      <CrimsonBoardStation x={4500} y={4450} width={1740} height={760} rotation={0.5} mountFrom={11120} mountTo={12700}>
        <div style={{width: '100%', height: '100%', position: 'relative', border: `3px solid ${C.crimson}`, overflow: 'hidden', boxShadow: '0 28px 65px rgba(0,0,0,0.85)'}}>
          <Img src={staticFile('assets/ep005/board/chips_rd_wafer_arm.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.32)'}} />
          <div style={{position: 'absolute', inset: '32px 40px', display: 'flex', gap: 28}}>
            <div style={{flex: 0.9, background: 'rgba(26,12,14,0.92)', border: `3px solid ${C.crimson}`, padding: 28, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', opacity: frame < 11700 ? 1 : 0.5}}>
              <div>
                <div style={{color: C.crimson, fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700}}>WASHINGTON’S SIDE</div>
                <div style={{fontFamily: FONT_HEAD, fontSize: 40, color: C.paper, marginTop: 6}}>“U.S. RIVALS LOSE ORDERS”</div>
              </div>
              <div style={{color: C.paper, fontFamily: FONT_BODY, fontSize: 21, lineHeight: 1.5}}>
                • U.S. toolmakers already face tight China bans.<br />• Servicing China’s DUV fleet helps Beijing print <strong>7nm AI chips</strong>.
              </div>
              <div style={{color: C.crimson, fontFamily: FONT_MONO, fontWeight: 700}}>CASE FOR THE BAN</div>
            </div>

            <div style={{flex: 1.2, background: 'rgba(14,14,16,0.94)', border: `3px solid ${C.paper}`, padding: 28, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
              <div style={{display: 'flex', gap: 18, alignItems: 'center'}}>
                <Img src={staticFile('assets/ep005/photos/christophe-fouquet.jpg')} style={{width: 82, height: 82, objectFit: 'cover', border: `2px solid ${C.paper}`}} />
                <div>
                  <div style={{color: C.crimson, fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700}}>VELDHOVEN · CEO CHRISTOPHE FOUQUET</div>
                  <div style={{fontFamily: FONT_HEAD, fontSize: 38, color: C.paper}}>“PUSHING BANS TOO FAR BACKFIRES”</div>
                </div>
              </div>
              <div style={{background: 'rgba(200,20,30,0.16)', borderLeft: `6px solid ${C.crimson}`, padding: '16px 20px', opacity: Math.max(0.25, smeePop)}}>
                <div style={{color: C.crimson, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 15}}>1. CHINA’S SMEE SPEEDS UP 2–3X</div>
                <div style={{color: C.paper, fontFamily: FONT_BODY, fontSize: 20, marginTop: 4}}>Domestic firms like SMEE already test homegrown immersion scanners.</div>
              </div>
              <div style={{background: 'rgba(242,238,230,0.1)', borderLeft: `6px solid ${C.paper}`, padding: '16px 20px', opacity: Math.max(0.25, rdPop)}}>
                <div style={{color: C.paper, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 15}}>2. HIGH-NA EUV R&D BUDGET SHRINKS</div>
                <div style={{color: C.grey, fontFamily: FONT_BODY, fontSize: 20, marginTop: 4}}>Lost service euros cut R&D that <strong style={{color: C.paper}}>Intel & TSMC</strong> depend on.</div>
              </div>
            </div>
          </div>
        </div>
      </CrimsonBoardStation>

      {/* STATION 15: (2200, 4400) December Defense Vote: Three Paths */}
      <CrimsonBoardStation x={2200} y={4400} width={1740} height={760} rotation={-0.4} mountFrom={12460} mountTo={13790}>
        <div style={{width: '100%', height: '100%', background: '#0E0E12', border: `3px solid ${C.paper}`, padding: '34px 42px', boxShadow: '0 28px 65px rgba(0,0,0,0.85)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
          <div>
            <span style={{background: C.crimson, color: C.paper, padding: '5px 14px', fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700}}>DECEMBER DEFENSE VOTE · WASHINGTON</span>
            <div style={{fontFamily: FONT_HEAD, fontSize: 52, color: C.paper, marginTop: 8}}>THREE PATHS SIT OPEN</div>
          </div>
          <div style={{display: 'flex', gap: 24}}>
            {[
              {n: 'PATH 01 · LOBBYING', t: 'STRIPPED FROM NDAA', d: 'EU & Japan strip MATCH Act before vote; Greer keeps talking.', c: C.paper, pop: p1},
              {n: 'PATH 02 · PASSES', t: '5-MONTH COUNTDOWN', d: 'Veldhoven, Tokyo & Washington enter a 150-day DUV parts clock.', c: '#F5D000', pop: p2},
              {n: 'PATH 03 · RETALIATION', t: 'BLOCKING STATUTE PULLED', d: 'A China export row explodes into an allied trade fight.', c: C.crimson, pop: p3},
            ].map((p, i) => (
              <div key={i} style={{flex: 1, background: '#16161C', borderTop: `6px solid ${p.c}`, padding: 26, opacity: Math.max(0.25, p.pop), transform: `translateY(${interpolate(p.pop, [0, 1], [35, 0])}px)`}}>
                <div style={{color: p.c, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 15}}>{p.n}</div>
                <div style={{color: C.paper, fontFamily: FONT_HEAD, fontSize: 32, marginTop: 10}}>{p.t}</div>
                <div style={{color: C.grey, fontFamily: FONT_BODY, fontSize: 19, marginTop: 12, lineHeight: 1.45}}>{p.d}</div>
              </div>
            ))}
          </div>
          <div style={{background: '#16161A', border: `2px solid ${C.crimson}`, padding: '14px 26px', color: C.paper, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 18, textAlign: 'center'}}>
            EP 004 RARE-EARTH DEADLINE × EP 005 CHIP TOOL DEADLINE COLLIDE
          </div>
        </div>
      </CrimsonBoardStation>

      {/* STATION 16: (0, 4450) Closing Wrench Metaphor */}
      <CrimsonBoardStation x={0} y={4450} width={1740} height={760} rotation={0} mountFrom={13550} mountTo={14027}>
        <div style={{width: '100%', height: '100%', position: 'relative', border: `3px solid ${C.crimson}`, overflow: 'hidden', boxShadow: '0 28px 65px rgba(0,0,0,0.9)'}}>
          <Img src={staticFile('assets/ep005/board/industrial_wrench_cleanroom.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.55)'}} />
          <div style={{position: 'absolute', inset: '38px 60px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
            <div style={{transform: `rotate(${wrenchAngle}deg)`, marginBottom: 18}}>
              <svg width="160" height="160" viewBox="0 0 210 210">
                <circle cx="105" cy="105" r="95" fill="rgba(14,14,14,0.8)" stroke={C.crimson} strokeWidth="5" />
                <path d="M 145 55 C 128 38, 102 42, 92 60 L 116 84 L 98 102 L 74 78 C 56 88, 52 114, 69 131 C 81 143, 98 145, 112 138 L 154 180 C 161 187, 173 187, 180 180 C 187 173, 187 161, 180 154 L 138 112 C 145 98, 143 81, 131 69 Z" fill={C.crimson} stroke={C.paper} strokeWidth="4" />
              </svg>
            </div>
            <div style={{background: 'rgba(14,14,14,0.88)', border: `2px solid ${C.crimson}`, padding: '22px 36px', maxWidth: 1260}}>
              <div style={{color: C.grey, fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700, letterSpacing: 2, marginBottom: 8}}>
                BORDERS STOP NEW SHIPMENTS FAST
              </div>
              <div style={{fontFamily: FONT_HEAD, fontSize: 54, color: C.paper, lineHeight: 1.15}}>
                “WHOEVER CONTROLS THE <span style={{color: C.crimson}}>WRENCH</span> DECIDES WHETHER THE MACHINES ALREADY RUNNING SURVIVE.”
              </div>
            </div>
          </div>
        </div>
      </CrimsonBoardStation>
    </>
  );
};
