from pathlib import Path
import sys
p=Path(sys.argv[1])/'src/app/(tabs)/home.tsx'
s=p.read_text(encoding='utf-8')
def replace(a,b):
 global s
 assert s.count(a)==1,a
 s=s.replace(a,b)
replace('Card, Chip, Ring, SpeakBtn, T, tap','Card, Chip, Ring, SpeakBtn, tap')
replace('makeStyles, useColors, useTheme','makeStyles, useColors')
replace('  const left = Math.max(0, goal - today);','  const left = Math.max(0, goal - today);\n  const goalProgress = goal > 0 ? Math.min(today / goal, 1) : 0;')
start=s.index('          <View style={s.stats}>')
end=s.index('        {/* ---------- word of the day ---------- */}',start)
s=s[:start]+'''          <TodayCard step={step} />
        </LinearGradient>

        <View style={s.stats}>
          <View style={s.stat}>
            <View style={s.statRow}>
              <Text style={s.statV}>{days}</Text>
              <Icon name="flame" size={16} color={c.goldDark} />
            </View>
            <Text style={s.statL}>Kunlik seriya</Text>
          </View>
          <View style={[s.stat, s.statSep]}>
            <Text style={s.statV}>{learned}</Text>
            <Text style={s.statL}>O‘rganildi</Text>
          </View>
          <View
            style={[s.stat, s.statSep]}
            accessibilityRole="progressbar"
            accessibilityLabel="Bugungi maqsad"
            accessibilityValue={{ min: 0, max: goal, now: Math.min(today, goal) }}
          >
            <Text style={s.statV}>
              {today}<Text style={s.statSmall}>{` / ${goal}`}</Text>
            </Text>
            <Text style={s.statL}>Kunlik maqsad</Text>
            <View style={s.goalTrack}>
              <View style={[s.goalFill, { width: `${goalProgress * 100}%`, backgroundColor: theme.p }]} />
            </View>
          </View>
        </View>

'''+s[end:]
replace('<StageCard key={st.id} stage={st} theme={theme} state={state} />', '''<StageCard key={st.id} stage={st} theme={theme} state={state} isNext={step.kind === 'new' && step.stage.id === st.id} />''')
replace('function TodayCard({ step, theme }: { step: NextStep; theme: Theme })', 'function TodayCard({ step }: { step: NextStep })')
start=s.index('    <Card style={s.today}')
end=s.index('/* ---------- stage card ---------- */',start)
s=s[:start]+'''    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${sub}`}
      onPress={() => { tap(); onPress(); }}
      style={({ pressed }) => [s.today, pressed && s.todayPressed]}
    >
      <View style={s.flex}>
        <View style={s.todayLabel}>
          <Icon name={icon} size={16} color={c.goldTop} />
          <Text style={s.todayK}>Bugungi mashg‘ulot</Text>
        </View>
        <Text style={s.todayT} numberOfLines={2}>{title}</Text>
        <Text style={s.todayS} numberOfLines={2}>{sub}</Text>
      </View>
      <View style={s.play}>
        <LinearGradient colors={[c.goldTop, c.gold]} style={StyleSheet.absoluteFill} />
        <Icon name={step.kind === 'locked' ? 'chevronRight' : 'play'} size={21} color={c.onGold} />
      </View>
    </Pressable>
  );
}

/* ---------- word of the day ---------- */

function WordOfDay({ word, code, theme }: { word: Word; code: LangCode; theme: Theme }) {
  const s = useS();
  return (
    <Card style={s.wod}>
      <View style={[s.mnf, { backgroundColor: theme.pl }]}>
        <Mnemonic word={word} width={96} ink={theme.pd} box={{ w: 92, h: 66 }} />
      </View>
      <View style={s.flex}>
        <Text style={s.wodK}>Kun so‘zi</Text>
        <Text style={s.wbB} numberOfLines={1} adjustsFontSizeToFit>{word.word}</Text>
        <Text style={s.wbS} numberOfLines={2}>{[word.ipa, word.translation].filter(Boolean).join(' · ')}</Text>
        {word.pos ? <Text style={s.wodPos} numberOfLines={1}>{word.pos}</Text> : null}
      </View>
      <SpeakBtn size={44} text={word.word} lang={code} wordId={word.id} />
    </Card>
  );
}

'''+s[end:]
replace('function StageCard({ stage, theme, state }: { stage: Stage; theme: Theme; state: AppState })', 'function StageCard({ stage, theme, state, isNext }: { stage: Stage; theme: Theme; state: AppState; isNext: boolean })')
replace('<Card style={s.stage} onPress', '<Card style={[s.stage, isNext && { borderColor: theme.p }]} onPress')
replace('size={58} stroke={6}', 'size={48} stroke={4}')
replace('  content: { paddingBottom: 32 },','  content: { width: \'100%\', maxWidth: 640, alignSelf: \'center\', paddingBottom: 32 },')
replace('    borderBottomLeftRadius: 34,\n    borderBottomRightRadius: 34,\n    paddingBottom: 64,','    borderBottomLeftRadius: 28,\n    borderBottomRightRadius: 28,\n    paddingBottom: 16,')
replace("  av: { width: 46, height: 46, borderRadius: 16", "  av: { width: 42, height: 42, borderRadius: 14")
replace('    height: 36,\n    paddingLeft: 6,','    height: 44,\n    paddingLeft: 8,')
replace('    borderRadius: 18,\n    backgroundColor: \'rgba(255,255,255,0.16)\',','    borderRadius: 22,\n    backgroundColor: \'rgba(255,255,255,0.16)\',')
start=s.index('  stats: {')
end=s.index('  sec: {',start)
s=s[:start]+'''  stats: {
    flexDirection: 'row',
    marginTop: 14,
    marginHorizontal: 22,
    paddingVertical: 11,
    borderRadius: 18,
    backgroundColor: c.surface,
    borderWidth: 1,
    borderColor: c.line,
  },
  stat: { flex: 1, minWidth: 0, paddingHorizontal: 10, gap: 2 },
  statSep: { borderLeftWidth: 1, borderLeftColor: c.line },
  statRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  statV: { fontFamily: F.h9, fontSize: 22, lineHeight: 26, color: c.ink, fontVariant: ['tabular-nums'] },
  statSmall: { fontFamily: F.r6, fontSize: 12, color: c.muted },
  statL: { fontFamily: F.r5, fontSize: 11, lineHeight: 15, color: c.muted },
  goalTrack: { height: 3, marginTop: 3, borderRadius: 2, backgroundColor: c.line, overflow: 'hidden' },
  goalFill: { height: 3, borderRadius: 2 },

  today: {
    marginTop: 16,
    marginHorizontal: 22,
    minHeight: 108,
    paddingVertical: 15,
    paddingHorizontal: 16,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.19)',
    backgroundColor: 'rgba(7,18,41,0.36)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  todayPressed: { opacity: 0.8 },
  todayLabel: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  todayK: { flexShrink: 1, fontFamily: F.r7, fontSize: 11, color: c.goldTop },
  todayT: { fontFamily: F.h9, fontSize: 23, lineHeight: 27, color: c.white, marginTop: 5 },
  todayS: { fontFamily: F.r5, fontSize: 12, lineHeight: 17, color: 'rgba(255,255,255,0.77)', marginTop: 2 },
  play: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  wod: {
    marginTop: 12,
    marginHorizontal: 22,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: c.line,
  },
  mnf: {
    width: 96,
    height: 74,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  wodK: { fontFamily: F.r7, fontSize: 11, color: c.goldText, marginBottom: 2 },
  wbB: { fontFamily: F.h9, fontSize: 22, lineHeight: 26, color: c.ink },
  wbS: { fontFamily: F.r5, fontSize: 12, lineHeight: 16, color: c.muted, marginTop: 2 },
  wodPos: { fontFamily: F.r5, fontSize: 10, lineHeight: 14, color: c.muted, marginTop: 3 },

'''+s[end:]
replace('    paddingTop: 22,\n    paddingHorizontal: 22,','    paddingTop: 20,\n    paddingHorizontal: 22,')
replace("    marginBottom: 12,\n    padding: 14,", "    marginBottom: 9,\n    padding: 12,\n    borderWidth: 1,\n    borderColor: c.line,")
replace("    width: 58,\n    height: 58,", "    width: 48,\n    height: 48,")
replace('  pct: { fontFamily: F.h9, fontSize: 13.5 },','  pct: { fontFamily: F.h9, fontSize: 12 },')
p.write_text(s,encoding='utf-8')
