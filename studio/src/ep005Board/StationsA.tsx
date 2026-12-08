import React from 'react';
import {Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CrimsonBoardStation, CrimsonLaptopCall} from '../kit/InfiniteBoard';
import {C, FONT_BODY, FONT_HEAD, FONT_MONO} from '../theme';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/**
 * Stations 1–8 of EP005-Board (0:00 -> 3:16.6 | Frames 0 -> 5898)
 */
export const Ep005StationsA: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Station 1 (0..376)
  const s1Card = spring({frame: frame - 15, fps, config: {damping: 14, stiffness: 120}});
  const s1Stamp = spring({frame: frame - 115, fps, config: {damping: 11, stiffness: 190}});
  const s1Ally = spring({frame: frame - 224, fps, config: {damping: 13, stiffness: 140}});

  // Station 3 (835..1250)
  const pointerBeam = interpolate(frame, [985, 1040], [0, 1], clamp);
  const routeProg = interpolate(frame, [995, 1065], [0, 1], clamp);
  const bossStamp = spring({frame: frame - 1161, fps, config: {damping: 11, stiffness: 190}});

  // Station 4 (1250..1911)
  const billHl = interpolate(frame, [1535, 1630], [0, 100], clamp);
  const exportStamp = spring({frame: frame - 1605, fps, config: {damping: 11, stiffness: 185}});

  // Station 5 (1911..3005)
  const showPlasma = frame >= 2278;
  const dropletCycle = (frame % 24) / 24;
  const plasmaFlash = dropletCycle > 0.42 && dropletCycle < 0.65 ? 1 : 0.25;
  const waferAngle = (frame * 2.5) % 360;

  // Station 6 (3005..4158)
  const unboltDist = interpolate(frame, [3320, 3440], [0, 150], {
    ...clamp,
    easing: Easing.out(Easing.back(1.2)),
  });
  const fdprLine = interpolate(frame, [3630, 3760], [0, 1], clamp);
  const blockStamp = spring({frame: frame - 3960, fps, config: {damping: 11, stiffness: 190}});

  // Station 8 (4912..5898)
  const passNum = Math.min(4, Math.floor(interpolate(frame, [4930, 5190], [1, 4.9], clamp)));
  const barProg = spring({frame: frame - 5460, fps, config: {damping: 14, stiffness: 90}});

  return (
    <>
      {/* STATION 1: (0, 0) Capitol + 150 Days + ASML Polaroid */}
      <CrimsonBoardStation x={0} y={0} width={1740} height={760} rotation={-0.5} mountFrom={0} mountTo={480}>
        <div style={{width: '100%', height: '100%', position: 'relative', border: `3px solid rgba(242,238,230,0.22)`, overflow: 'hidden', boxShadow: '0 28px 65px rgba(0,0,0,0.85)'}}>
          <Img src={staticFile('assets/ep005/board/capitol_chip_hook.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.54) contrast(1.15)'}} />
          <div style={{position: 'absolute', inset: '36px 46px', display: 'flex', alignItems: 'center', gap: 44}}>
            <div style={{flex: 0.92, background: C.paper, padding: '14px 14px 24px 14px', border: `3px solid ${C.ink}`, transform: `translateX(${interpolate(s1Card, [0, 1], [-120, 0])}px) rotate(-2deg)`, opacity: s1Card, position: 'relative'}}>
              <Img src={staticFile('assets/ep005/board/asml_cleanroom_euv.jpg')} style={{width: '100%', height: 350, objectFit: 'cover', border: `2px solid ${C.ink}`}} />
              <div style={{marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: C.ink}}>
                <span style={{fontFamily: FONT_HEAD, fontSize: 28, letterSpacing: 1}}>ASML · EUROPE’S TOP CHIP TOOL MAKER</span>
                <span style={{background: C.crimson, color: C.paper, padding: '4px 10px', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 13}}>VELDHOVEN</span>
              </div>
              {frame >= 110 && (
                <div style={{position: 'absolute', top: 22, right: 22, transform: `scale(${interpolate(s1Stamp, [0, 1], [1.7, 1])}) rotate(6deg)`, opacity: s1Stamp, background: C.crimson, color: C.paper, border: `3px solid ${C.paper}`, padding: '8px 16px', fontFamily: FONT_MONO, fontSize: 18, fontWeight: 700}}>
                  CHINA SERVICING BAN
                </div>
              )}
            </div>

            <div style={{flex: 1}}>
              <div style={{display: 'inline-block', background: C.crimson, color: C.paper, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 15, letterSpacing: 3, padding: '6px 16px', marginBottom: 10}}>
                CONGRESSIONAL ULTIMATUM
              </div>
              <div style={{fontFamily: FONT_HEAD, fontSize: 146, lineHeight: 0.95, color: C.paper, letterSpacing: 2}}>
                150 <span style={{color: C.crimson}}>DAYS</span>
              </div>
              <div style={{fontFamily: FONT_BODY, fontSize: 30, fontWeight: 800, color: C.paper, marginTop: 10}}>
                Force Europe’s top chip-tool maker to stop servicing machines inside China.
              </div>
              {frame >= 218 && (
                <div style={{marginTop: 22, opacity: s1Ally, transform: `translateY(${interpolate(s1Ally, [0, 1], [30, 0])}px)`, background: 'rgba(14,14,14,0.92)', border: `2px solid ${C.crimson}`, padding: '14px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <div>
                    <div style={{color: C.crimson, fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700}}>ALREADY BANNED EUV FROM BEIJING</div>
                    <div style={{color: C.paper, fontFamily: FONT_BODY, fontSize: 21, fontWeight: 800}}>Why target a loyal European ally?</div>
                  </div>
                  <div style={{background: C.crimson, color: C.paper, fontFamily: FONT_HEAD, fontSize: 30, padding: '4px 16px'}}>?</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </CrimsonBoardStation>

      {/* STATION 2: (2300, 120) Brussels Laptop Video Call */}
      <CrimsonBoardStation x={2300} y={120} width={1740} height={760} rotation={0.4} mountFrom={280} mountTo={960}>
        <CrimsonLaptopCall
          leftImage="assets/ep005/board/eu_commissioner_call.jpg"
          leftName="MAROŠ ŠEFČOVIČ"
          leftRole="EU TRADE COMMISSIONER"
          leftTag="BRUSSELS · EU TRADE"
          rightImage="assets/ep005/board/us_envoy_call.jpg"
          rightName="JAMIESON GREER"
          rightRole="U.S. TRADE REPRESENTATIVE"
          rightTag="WASHINGTON D.C. · USTR"
          leanStartFrame={600}
          quote="“Controls between allies must be agreed, not imposed.”"
          highlightStartFrame={661}
          lineBadgeFrame={790}
          callSeconds={Math.max(0, Math.floor((frame - 376) / 30))}
        />
      </CrimsonBoardStation>

      {/* STATION 3: (4600, -180) Hague Parliament pointing left into Netherlands Map */}
      <CrimsonBoardStation x={4600} y={-180} width={1740} height={760} rotation={-0.6} mountFrom={730} mountTo={1360}>
        <div style={{width: '100%', height: '100%', display: 'flex', flexDirection: 'row-reverse', gap: 26, position: 'relative'}}>
          <div style={{flex: 1.05, border: `4px solid ${C.crimson}`, overflow: 'hidden', position: 'relative', boxShadow: '0 24px 60px rgba(0,0,0,0.8)'}}>
            <Img src={staticFile('assets/ep005/board/dutch_parliament_hague.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            <div style={{position: 'absolute', top: 18, left: 18, background: 'rgba(14,14,14,0.92)', borderLeft: `5px solid ${C.crimson}`, padding: '10px 16px', color: C.paper}}>
              <div style={{color: C.crimson, fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700}}>NOV 26 · THE HAGUE</div>
              <div style={{fontFamily: FONT_HEAD, fontSize: 28, letterSpacing: 1}}>MINISTER SJOERD SJOERDSMA</div>
            </div>
          </div>

          <div style={{flex: 0.95, background: C.paper, border: `4px solid ${C.ink}`, overflow: 'hidden', position: 'relative', boxShadow: '0 24px 60px rgba(0,0,0,0.8)'}}>
            <svg width="820" height="760" viewBox="0 0 820 760">
              <rect width="820" height="760" fill="#E6E1D3" />
              <path d="M 0 0 L 420 0 C 350 70, 270 130, 240 205 C 210 280, 175 340, 130 410 L 0 490 Z" fill="#C2CFD9" />
              <path d="M 410 65 L 540 58 L 625 125 L 640 220 L 675 315 L 635 415 L 665 510 L 610 600 L 550 655 L 485 615 L 410 565 L 330 530 L 250 480 L 200 415 L 220 330 L 250 245 L 295 170 L 365 110 Z" fill={C.paper} stroke="#6E6860" strokeWidth="4" />
              <path d="M 270 325 Q 390 395 495 510" fill="none" stroke={C.crimson} strokeWidth="7" strokeDasharray="16 12" strokeDashoffset={(1 - routeProg) * 340} />
              <circle cx="270" cy="325" r="12" fill={C.ink} />
              <rect x="75" y="280" width="175" height="44" fill={C.ink} />
              <text x="162" y="309" textAnchor="middle" fill={C.paper} fontSize="17" fontWeight="900">THE HAGUE</text>
              {routeProg > 0.65 && (
                <g>
                  <circle cx="495" cy="510" r={18 + Math.sin(frame * 0.25) * 6} fill="rgba(200,20,30,0.35)" />
                  <circle cx="495" cy="510" r="14" fill={C.crimson} stroke={C.ink} strokeWidth="4" />
                  <rect x="520" y="476" width="245" height="68" fill={C.ink} />
                  <text x="536" y="504" fill={C.crimson} fontSize="13" fontWeight="900">ASML HEADQUARTERS</text>
                  <text x="536" y="532" fill={C.paper} fontSize="22" fontWeight="900">VELDHOVEN</text>
                </g>
              )}
            </svg>
            {frame >= 1155 && (
              <div style={{position: 'absolute', bottom: 24, left: 24, right: 24, transform: `scale(${interpolate(bossStamp, [0, 1], [1.35, 1])}) rotate(-1.5deg)`, opacity: bossStamp, background: C.crimson, color: C.paper, border: `4px solid ${C.ink}`, padding: '12px 20px', textAlign: 'center', fontFamily: FONT_HEAD, fontSize: 32, letterSpacing: 1}}>
                “AMERICA ISN’T VELDHOVEN’S BOSS.”
              </div>
            )}
          </div>

          {frame >= 985 && (
            <svg width="1740" height="760" viewBox="0 0 1740 760" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
              <line x1="1095" y1="265" x2={1095 - pointerBeam * 600} y2={265 + pointerBeam * 235} stroke={C.crimson} strokeWidth="6" strokeDasharray="12 8" />
            </svg>
          )}
        </div>
      </CrimsonBoardStation>

      {/* STATION 4: (6800, 160) ASML + MATCH Act Dossier */}
      <CrimsonBoardStation x={6800} y={160} width={1740} height={760} rotation={0.5} mountFrom={1150} mountTo={2020}>
        <div style={{width: '100%', height: '100%', position: 'relative', border: `3px solid rgba(242,238,230,0.22)`, overflow: 'hidden', boxShadow: '0 28px 65px rgba(0,0,0,0.85)'}}>
          <Img src={staticFile('assets/ep005/board/asml_cleanroom_euv.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.4)'}} />
          <div style={{position: 'absolute', inset: '38px 46px', display: 'flex', gap: 34, alignItems: 'center'}}>
            <div style={{flex: 0.9, background: 'rgba(14,14,14,0.92)', border: `3px solid ${C.crimson}`, padding: 32, color: C.paper}}>
              <div style={{color: C.crimson, fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700, letterSpacing: 3}}>AT THE CENTER</div>
              <div style={{fontFamily: FONT_HEAD, fontSize: 92, color: C.paper, lineHeight: 0.95, marginTop: 6}}>ASML</div>
              <div style={{fontFamily: FONT_BODY, fontSize: 22, color: C.grey, marginTop: 12, lineHeight: 1.45}}>
                One quiet Dutch town sparked a transatlantic clash. Open the machine itself.
              </div>
            </div>
            <div style={{flex: 1.15, background: C.paper, color: C.ink, border: `4px solid ${C.ink}`, padding: 32}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <span style={{background: C.crimson, color: C.paper, padding: '5px 12px', fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700}}>BIPARTISAN BILL · DEC NDAA</span>
                <span style={{fontFamily: FONT_MONO, fontWeight: 700}}>H.R. 8170 / S. 4281</span>
              </div>
              <div style={{fontFamily: FONT_HEAD, fontSize: 62, marginTop: 10}}>THE MATCH ACT</div>
              <div style={{marginTop: 12, fontFamily: FONT_BODY, fontSize: 23, fontWeight: 800, position: 'relative', display: 'inline-block', padding: '4px 6px'}}>
                <span style={{position: 'absolute', left: 0, top: 2, bottom: 2, width: `${billHl}%`, background: '#F5D000'}} />
                <span style={{position: 'relative'}}>5 months to comply — or U.S. export law hits European factories.</span>
              </div>
              {frame >= 1600 && (
                <div style={{marginTop: 20, transform: `scale(${interpolate(exportStamp, [0, 1], [1.4, 1])})`, opacity: exportStamp, border: `3px solid ${C.crimson}`, background: 'rgba(200,20,30,0.14)', color: C.crimson, padding: '8px 18px', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 18, display: 'inline-block'}}>
                  EXTRATERRITORIAL U.S. EXPORT LAW
                </div>
              )}
            </div>
          </div>
        </div>
      </CrimsonBoardStation>

      {/* STATION 5: (6800, 1450) EUV City Bus -> 50k Tin Droplets Plasma Engine */}
      <CrimsonBoardStation x={6800} y={1450} width={1740} height={760} rotation={-0.4} mountFrom={1790} mountTo={3120}>
        <div style={{width: '100%', height: '100%', background: '#0E0E12', border: `3px solid ${C.crimson}`, padding: '28px 36px', boxShadow: '0 28px 65px rgba(0,0,0,0.85)', position: 'relative', overflow: 'hidden'}}>
          <Img src={staticFile('assets/ep005/board/asml_cleanroom_euv.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.14}} />
          <div style={{position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <div>
                <span style={{background: C.crimson, color: C.paper, padding: '5px 12px', fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700, letterSpacing: 2}}>
                  {showPlasma ? 'INSIDE THE EUV CABINET' : 'VELDHOVEN CLEANROOM FLOOR'}
                </span>
                <div style={{fontFamily: FONT_HEAD, fontSize: 48, color: C.paper, marginTop: 6}}>
                  {showPlasma ? '50,000 MOLTEN TIN DROPLETS EVERY SECOND' : 'EUV SCANNER: TALL AS A CITY BUS'}
                </div>
              </div>
              <div style={{background: 'rgba(200,20,30,0.18)', border: `2px solid ${C.crimson}`, padding: '10px 20px', textAlign: 'right'}}>
                <div style={{color: C.paper, fontFamily: FONT_HEAD, fontSize: 34}}>13.5 NM</div>
                <div style={{color: C.crimson, fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700}}>HOTTER THAN THE SUN</div>
              </div>
            </div>

            {!showPlasma ? (
              <svg width="1660" height="530" viewBox="0 0 1660 530">
                <line x1="60" y1="470" x2="1600" y2="470" stroke="#6E6860" strokeWidth="4" />
                <g transform="translate(130, 195)">
                  <rect width="540" height="235" rx="20" fill="#2E323B" />
                  {[40, 145, 250, 355].map((wx, idx) => <rect key={idx} x={wx} y="32" width="85" height="75" rx="8" fill="#0E0E12" />)}
                  <circle cx="115" cy="246" r="34" fill={C.ink} stroke="#8A8580" strokeWidth="6" />
                  <circle cx="425" cy="246" r="34" fill={C.ink} stroke="#8A8580" strokeWidth="6" />
                  <text x="270" y="185" textAnchor="middle" fill={C.paper} fontSize="22" fontWeight="900">CITY BUS (~3.2m)</text>
                </g>
                <g transform="translate(840, 35)">
                  <rect width="680" height="435" fill="#17171B" stroke={C.crimson} strokeWidth="4" />
                  <rect x="28" y="28" width="290" height="380" fill="#0E0E12" stroke="#333" strokeWidth="2" />
                  <rect x="342" y="28" width="308" height="230" fill="#0E0E12" stroke="#333" strokeWidth="2" />
                  <rect x="342" y="276" width="308" height="132" fill="#1E1418" stroke={C.crimson} strokeWidth="2" />
                  <text x="496" y="348" textAnchor="middle" fill={C.crimson} fontSize="22" fontWeight="900">TIN PLASMA LIGHT BOX</text>
                  <text x="172" y="210" textAnchor="middle" fill={C.paper} fontSize="28" fontWeight="900">ASML EUV</text>
                </g>
              </svg>
            ) : (
              <svg width="1660" height="530" viewBox="0 0 1660 530">
                <rect x="20" y="10" width="1620" height="505" fill="#0B0B0E" stroke="#333" strokeWidth="3" />
                <rect x="195" y="25" width="90" height="60" fill="#4A4A52" />
                <text x="240" y="62" textAnchor="middle" fill={C.paper} fontSize="14" fontWeight="800">NOZZLE</text>
                {[0, 0.33, 0.66].map((off, i) => {
                  const p = (dropletCycle + off) % 1;
                  return <circle key={i} cx="240" cy={100 + p * 260} r={p > 0.4 && p < 0.6 ? 11 : 7} fill="#F5D000" />;
                })}
                <rect x="55" y="220" width="90" height="42" fill={C.crimson} />
                <text x="100" y="246" textAnchor="middle" fill={C.paper} fontSize="13" fontWeight="900">2x LASER</text>
                <line x1="145" y1="241" x2="240" y2="241" stroke={C.crimson} strokeWidth={plasmaFlash > 0.5 ? 8 : 3} opacity={plasmaFlash} />
                <circle cx="240" cy="241" r={plasmaFlash > 0.5 ? 48 : 20} fill="rgba(245,208,0,0.35)" />
                <circle cx="240" cy="241" r={plasmaFlash > 0.5 ? 22 : 9} fill="#FFF7AE" />
                <line x1="265" y1="241" x2="830" y2="145" stroke="#9D7BFF" strokeWidth="5" strokeDasharray="10 6" />
                <path d="M 780 110 Q 855 162 930 110" fill="none" stroke={C.paper} strokeWidth="14" strokeLinecap="round" />
                <text x="855" y="84" textAnchor="middle" fill={C.paper} fontSize="19" fontWeight="900">CARL ZEISS MIRRORS (GERMANY)</text>
                <line x1="855" y1="145" x2="1220" y2="245" stroke="#9D7BFF" strokeWidth="5" />
                <path d="M 1185 188 Q 1245 245 1185 312" fill="none" stroke={C.paper} strokeWidth="14" strokeLinecap="round" />
                <line x1="1205" y1="250" x2="1375" y2="395" stroke="#F5D000" strokeWidth="6" />
                <g transform={`translate(1400, 405) rotate(${waferAngle})`}>
                  <circle cx="0" cy="0" r="74" fill="#1C1D22" stroke="#F5D000" strokeWidth="4" />
                  {Array.from({length: 6}).map((_, i) => (
                    <rect key={i} x={-40 + (i % 3) * 28} y={-35 + Math.floor(i / 3) * 38} width="22" height="28" fill={C.crimson} />
                  ))}
                </g>
                <text x="1400" y="502" textAnchor="middle" fill={C.paper} fontSize="16" fontWeight="900">SILICON WAFER</text>
              </svg>
            )}
          </div>
        </div>
      </CrimsonBoardStation>

      {/* STATION 6: (4600, 1650) $380M Price + Unbolt Cymer + FDPR */}
      <CrimsonBoardStation x={4600} y={1650} width={1740} height={760} rotation={0.5} mountFrom={2880} mountTo={4270}>
        <div style={{width: '100%', height: '100%', background: '#0E0E12', border: `3px solid ${C.crimson}`, padding: '30px 38px', boxShadow: '0 28px 65px rgba(0,0,0,0.85)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div>
              <span style={{background: C.crimson, color: C.paper, padding: '5px 12px', fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700}}>U.S. JURISDICTION HOOK</span>
              <div style={{fontFamily: FONT_HEAD, fontSize: 48, color: C.paper, marginTop: 6}}>UNBOLT THE LIGHT BOX: SAN DIEGO INSIDE EUROPE</div>
            </div>
            <div style={{background: C.paper, color: C.ink, padding: '10px 22px', textAlign: 'right'}}>
              <div style={{fontFamily: FONT_HEAD, fontSize: 40, lineHeight: 1}}>$380M</div>
              <div style={{fontFamily: FONT_MONO, fontSize: 12, fontWeight: 700}}>HIGH-NA EUV · ONLY ASML</div>
            </div>
          </div>

          <svg width="1660" height="530" viewBox="0 0 1660 530">
            <rect x="80" y="45" width="520" height="290" fill="#17171B" stroke={C.paper} strokeWidth="4" />
            <text x="340" y="108" textAnchor="middle" fill={C.paper} fontSize="32" fontWeight="900">ASML EUV FRAME</text>
            <text x="340" y="146" textAnchor="middle" fill={C.grey} fontSize="19" fontWeight="700">VELDHOVEN, NETHERLANDS</text>
            <g transform={`translate(${unboltDist * 1.4}, ${unboltDist * 0.58})`}>
              <rect x="110" y="210" width="460" height="125" fill="#2A1215" stroke="#F5D000" strokeWidth="4" />
              <text x="340" y="264" textAnchor="middle" fill="#F5D000" fontSize="26" fontWeight="900">CYMER PLASMA SOURCE</text>
              <text x="340" y="300" textAnchor="middle" fill={C.paper} fontSize="17" fontWeight="700">SAN DIEGO, CA · BOUGHT IN 2013</text>
            </g>
            <g transform="translate(1050, 55)">
              <rect width="540" height="215" fill="#1D1214" stroke={C.crimson} strokeWidth="4" />
              <text x="270" y="50" textAnchor="middle" fill={C.crimson} fontSize="18" fontWeight="900">U.S. EXPORT LAW</text>
              <text x="270" y="100" textAnchor="middle" fill={C.paper} fontSize="30" fontWeight="900">FOREIGN DIRECT PRODUCT RULE</text>
              <text x="270" y="148" textAnchor="middle" fill={C.grey} fontSize="18">U.S. hardware inside lets Washington dictate</text>
              <text x="270" y="178" textAnchor="middle" fill={C.grey} fontSize="18">where foreign tools go or who services them.</text>
            </g>
            <path d={`M 1050 175 C 880 175, 840 ${300 + unboltDist * 0.5}, ${570 + unboltDist * 1.4} ${272 + unboltDist * 0.58}`} fill="none" stroke={C.crimson} strokeWidth="6" strokeDasharray="14 8" opacity={fdprLine} />
            {frame >= 3940 && (
              <g transform={`translate(1050, 345) scale(${interpolate(blockStamp, [0, 1], [1.35, 1])})`} opacity={blockStamp}>
                <rect width="540" height="115" fill="rgba(200,20,30,0.22)" stroke={C.crimson} strokeWidth="4" />
                <text x="270" y="48" textAnchor="middle" fill={C.paper} fontSize="26" fontWeight="900">AFTER 2019: EUV BLOCKED TO CHINA</text>
                <text x="270" y="84" textAnchor="middle" fill={C.grey} fontSize="19">The Hague denied EUV licenses for Beijing.</text>
              </g>
            )}
          </svg>
        </div>
      </CrimsonBoardStation>

      {/* STATION 7: (2300, 1600) Water Immersion DUV */}
      <CrimsonBoardStation x={2300} y={1600} width={1740} height={760} rotation={-0.5} mountFrom={4030} mountTo={5030}>
        <div style={{width: '100%', height: '100%', background: '#0D1117', border: `3px solid ${C.paper}`, padding: '28px 36px', boxShadow: '0 28px 65px rgba(0,0,0,0.85)', display: 'flex', gap: 32, alignItems: 'center'}}>
          <div style={{flex: 0.95, height: '100%', overflow: 'hidden', border: `3px solid ${C.crimson}`, position: 'relative'}}>
            <Img src={staticFile('assets/ep005/board/duv_water_wafer.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(transparent, rgba(10,10,12,0.95) 40%)', padding: '28px 22px 18px 22px'}}>
              <span style={{background: C.crimson, color: C.paper, padding: '4px 10px', fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700}}>DUV IMMERSION</span>
              <div style={{fontFamily: FONT_HEAD, fontSize: 34, color: C.paper, marginTop: 6}}>HOW CHINA PRINTED 7NM WITHOUT EUV</div>
            </div>
          </div>
          <div style={{flex: 1.05, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
            <div>
              <div style={{color: C.crimson, fontFamily: FONT_MONO, fontSize: 15, fontWeight: 700}}>OPTICAL PHYSICS WORKAROUND</div>
              <div style={{fontFamily: FONT_HEAD, fontSize: 44, color: C.paper, marginTop: 4}}>THEY USED PURE WATER INSTEAD</div>
            </div>
            <svg width="830" height="460" viewBox="0 0 830 460">
              <rect width="830" height="460" fill="#12141A" stroke="#333" strokeWidth="2" />
              <rect x="275" y="45" width="280" height="80" fill="#2E323B" />
              <text x="415" y="92" textAnchor="middle" fill={C.paper} fontSize="22" fontWeight="900">193nm DUV LENS</text>
              <path d="M 260 125 L 570 125 C 595 215, 595 295, 570 355 L 260 355 C 235 295, 235 215, 260 125 Z" fill="rgba(0,212,255,0.26)" stroke="#00E5FF" strokeWidth="3" />
              <text x="415" y="245" textAnchor="middle" fill="#00E5FF" fontSize="20" fontWeight="900">PURE WATER (n = 1.44)</text>
              <polygon points="315,125 515,125 450,355 380,355" fill="rgba(245,208,0,0.35)" stroke="#F5D000" strokeWidth="4" />
              <rect x="140" y="355" width="550" height="30" fill="#4A4A52" />
              <text x="415" y="425" textAnchor="middle" fill={C.paper} fontSize="21" fontWeight="900">Water bends light tighter onto silicon → reaches 7nm</text>
            </svg>
          </div>
        </div>
      </CrimsonBoardStation>

      {/* STATION 8: (0, 1600) SMIC Multi-Patterning + 2023-24 Buying Surge */}
      <CrimsonBoardStation x={0} y={1600} width={1740} height={760} rotation={0.5} mountFrom={4790} mountTo={6020}>
        <div style={{width: '100%', height: '100%', background: C.paper, color: C.ink, border: `4px solid ${C.ink}`, padding: '30px 42px', boxShadow: '0 28px 65px rgba(0,0,0,0.85)', display: 'flex', gap: 36}}>
          <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
            <div>
              <span style={{background: C.ink, color: C.paper, padding: '5px 12px', fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700}}>SMIC MULTI-PATTERNING</span>
              <div style={{fontFamily: FONT_HEAD, fontSize: 42, marginTop: 8}}>MULTIPLE PASSES PER WAFER</div>
            </div>
            <div style={{display: 'flex', gap: 12}}>
              {[1, 2, 3, 4].map((n) => (
                <div key={n} style={{flex: 1, padding: '14px 0', textAlign: 'center', background: passNum >= n ? C.crimson : '#E2DCD0', color: passNum >= n ? C.paper : C.ink, border: `2px solid ${C.ink}`, fontFamily: FONT_HEAD, fontSize: 24}}>
                  PASS {n}
                </div>
              ))}
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
              {[
                {k: 'CHEMICALS WASTED', v: '4X HIGHER'},
                {k: 'CHIP YIELDS', v: 'CUT SHARPLY'},
                {k: 'HARDWARE WEAR', v: 'BURNS OUT FAST'},
              ].map((m, idx) => (
                <div key={idx} style={{background: '#E8E2D5', borderLeft: `6px solid ${C.crimson}`, padding: '12px 18px', display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontWeight: 800, fontSize: 19}}>
                  <span>{m.k}</span>
                  <span style={{color: C.crimson}}>{m.v}</span>
                </div>
              ))}
            </div>
            <div style={{background: C.ink, color: C.paper, padding: '12px 20px', fontFamily: FONT_HEAD, fontSize: 26, textAlign: 'center'}}>STILL, IT PRINTS 7NM CHIPS.</div>
          </div>

          <div style={{flex: 1, background: '#E8E2D5', border: `3px solid ${C.ink}`, padding: '26px 32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
            <div>
              <div style={{fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700, color: C.crimson}}>CHINESE FAB STOCKPILING</div>
              <div style={{fontFamily: FONT_HEAD, fontSize: 36, marginTop: 4}}>HUNDREDS BOUGHT BEFORE 2023–24 RULES</div>
            </div>
            <div style={{display: 'flex', alignItems: 'flex-end', gap: 20, height: 320, paddingBottom: 24, borderBottom: `3px solid ${C.ink}`}}>
              {[
                {yr: '2021', h: 110, col: '#2E323B'},
                {yr: '2022', h: 135, col: '#2E323B'},
                {yr: '2023', h: 255, col: '#F5D000'},
                {yr: '2024', h: 280, col: C.crimson},
                {yr: '2025', h: 150, col: '#6E6860'},
              ].map((b, i) => (
                <div key={i} style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                  <div style={{width: '100%', height: `${b.h * barProg}px`, background: b.col, border: `3px solid ${C.ink}`}} />
                  <div style={{marginTop: 8, fontFamily: FONT_HEAD, fontSize: 24}}>{b.yr}</div>
                </div>
              ))}
            </div>
            <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 18}}>
              Did those bans stop China’s chip lines? <span style={{color: C.crimson}}>Not at all.</span>
            </div>
          </div>
        </div>
      </CrimsonBoardStation>
    </>
  );
};
