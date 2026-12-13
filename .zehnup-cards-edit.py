from pathlib import Path
import sys
p=Path(sys.argv[1])/'src/app/(tabs)/cards.tsx'
s=p.read_text(encoding='utf-8')
def replace(a,b):
 global s
 assert s.count(a)==1,a
 s=s.replace(a,b)
replace('Chip, SpeakBtn, tap','Chip, Ring, SpeakBtn, tap')
replace('hasPremium, isLearned, isPurchased, learnedCount, useApp','hasPremium, isLearned, isPurchased, useApp')
replace('type Section = { stage: Stage; purchased: boolean; premium: boolean; count: number; data: Row[] };',
        'type Section = { stage: Stage; premium: boolean; total: number; learned: number; expanded: boolean; data: Row[] };')
replace("  const [filter, setFilter] = useState<Filter>('all');", """  const [filter, setFilter] = useState<Filter>('all');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});""")
a=s.index('  const total = useMemo')
b=s.index('  // Stable callbacks:',a)
s=s[:a]+'''  const library = useMemo(() => index
    .filter(({ stage }) => isPurchased(state, stage))
    .map(({ stage, words }) => ({
      stage,
      words: words.map((it) => ({ ...it, learned: isLearned(state.progress[it.word.id]) })),
      premium: hasPremium(state, stage),
    })), [index, state]);

  const counts = useMemo(() => {
    const total = library.reduce((n, st) => n + st.words.length, 0);
    const learned = library.reduce((n, st) => n + st.words.filter((it) => it.learned).length, 0);
    return { all: total, learned, new: total - learned };
  }, [library]);

  const sections = useMemo<Section[]>(() => {
    const q = norm(deferredQuery);
    const filtering = !!q || filter !== 'all';
    const result: Section[] = [];
    for (const { stage, words, premium } of library) {
      const matches = filtering ? words.filter((it) => (
        (!q || it.key.includes(q)) && (filter === 'all' || it.learned === (filter === 'learned'))
      )) : words;
      if (filtering && !matches.length) continue;
      const isExpanded = matches.length > 0 && (expanded[(filtering ? 'filtered:' : '') + stage.id] ?? filtering);
      result.push({
        stage, premium, total: words.length, learned: words.filter((it) => it.learned).length,
        expanded: isExpanded, data: isExpanded ? pairs(matches) : [],
      });
    }
    return result;
  }, [library, deferredQuery, filter, expanded]);

  const reset = useCallback(() => {
    setQuery('');
    setFilter('all');
  }, []);

  const toggleSection = useCallback((section: Section) => {
    const key = (norm(deferredQuery) || filter !== 'all' ? 'filtered:' : '') + section.stage.id;
    tap();
    setExpanded((current) => ({ ...current, [key]: !section.expanded }));
  }, [deferredQuery, filter]);

'''+s[b:]
replace('<SectionHead section={section} theme={theme} />','<SectionHead section={section} theme={theme} onToggle={toggleSection} />')
replace('    [theme],','    [theme, toggleSection],')
replace('${total} so‘z · ${learned} tasi', '${counts.all} so‘z · ${counts.learned} tasi')
replace('        contentContainerStyle={[s.list, { paddingBottom: TAB_BAR_SPACE }]}', "        contentContainerStyle={[s.list, { paddingBottom: TAB_BAR_SPACE }]}\n        style={s.listFrame}")
a=s.index('function SectionHead(')
b=s.index('/* ---------- word card',a)
s=s[:a]+'''function SectionHead({ section, theme, onToggle }: { section: Section; theme: Theme; onToggle: (section: Section) => void }) {
  const s = useS();
  const c = useColors();
  const { stage, expanded, total, learned, premium } = section;
  const progress = total ? learned / total : 0;
  return (
    <Pressable
      onPress={() => onToggle(section)}
      disabled={total === 0}
      accessibilityRole="button"
      accessibilityState={{ expanded, disabled: total === 0 }}
      accessibilityLabel={`${stage.order}-qism, ${stage.title}, ${learned} / ${total} so‘z o‘rganildi`}
      style={({ pressed }) => [s.secHead, expanded && { borderColor: theme.p }, pressed && { opacity: 0.82 }]}
    >
      <Ring value={progress} size={48} stroke={4} color={theme.p} track={theme.pl}>
        <Text style={[s.secPct, { color: theme.pd }]}>{Math.round(progress * 100)}%</Text>
      </Ring>
      <View style={s.secBody}>
        <Text style={s.secTitle} numberOfLines={2}>{stage.order}-qism · {stage.title}</Text>
        <Text style={s.secProgress}>{learned} / {total} so‘z o‘rganildi</Text>
        <View style={s.secTags}>
          {stage.orgId ? <Chip label="O‘quv markaz" tone="ok" icon="users" /> :
            stage.free ? <Chip label="Bepul" tone="ok" icon="check" /> :
              <Chip label="Ochildi" tone="primary" icon="check" theme={theme} />}
          {premium ? <Chip label="Yuklangan" tone="primary" icon="download" theme={theme} /> : null}
        </View>
      </View>
      <Icon name={expanded ? 'chevronDown' : 'chevronRight'} color={c.faint} />
    </Pressable>
  );
}

'''+s[b:]
replace("    head: { paddingHorizontal: 20, paddingBottom: 4 },","    head: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: PAD, paddingBottom: 10 },")
replace("    filters: { flexDirection: 'row', gap: 8, marginTop: 14 },","    filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },")
replace("    list: { flexGrow: 1, paddingHorizontal: 20 },","    listFrame: { width: '100%', maxWidth: 560, alignSelf: 'center' },\n    list: { flexGrow: 1, paddingHorizontal: PAD, paddingTop: 4 },")
replace("    secHead: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 20, marginBottom: 10 },\n    secTitle: { flex: 1, fontFamily: F.h9, fontSize: 16, color: c.ink },", """    secHead: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10, padding: 12, borderRadius: 20, borderWidth: 1, borderColor: c.line, backgroundColor: c.card },
    secBody: { flex: 1, minWidth: 0 },
    secPct: { fontFamily: F.h9, fontSize: 12 },
    secTitle: { fontFamily: F.h9, fontSize: 16, color: c.ink },
    secProgress: { marginTop: 2, fontFamily: F.r5, fontSize: 12.5, color: c.muted },
    secTags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 7 },""")
p.write_text(s,encoding='utf-8')
