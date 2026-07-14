import React, { useState, useEffect } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, spacing, radius, shadow } from '../theme';

const STORAGE_KEY = 'fort_journal_entries';

const MOODS = [
  { emoji: '😔', label: 'Sad' },
  { emoji: '😰', label: 'Anxious' },
  { emoji: '😤', label: 'Frustrated' },
  { emoji: '😐', label: 'Numb' },
  { emoji: '🙂', label: 'Okay' },
  { emoji: '😊', label: 'Good' },
];

const PROMPTS = [
  "What's weighing on your mind right now?",
  "What's one thing you're grateful for today?",
  "What would you tell a friend who felt the way you do?",
  "What do you need most right now?",
  "What's one small win you had today, however tiny?",
  "What are you looking forward to, even slightly?",
  "What emotion is sitting with you, and where do you feel it?",
  "What would make tomorrow feel a little easier?",
];

const formatDate = (isoString) => {
  const d = new Date(isoString);
  return d.toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
  });
};

const formatTime = (isoString) => {
  const d = new Date(isoString);
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
};

export default function Reflect() {
  const [text, setText] = useState('');
  const [mood, setMood] = useState(null);
  const [promptIndex, setPromptIndex] = useState(0);
  const [showPrivacyNote, setShowPrivacyNote] = useState(true);
  const [entries, setEntries] = useState([]);
  const [view, setView] = useState('write'); // 'write' | 'journal'
  const [expandedEntry, setExpandedEntry] = useState(null);
  const [editingEntry, setEditingEntry] = useState(null);

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) setEntries(JSON.parse(stored));
    } catch (e) {
      console.error('Failed to load journal entries', e);
    }
  };

  const saveEntriesToStorage = async (updatedEntries) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEntries));
    } catch (e) {
      console.error('Failed to save journal entries', e);
    }
  };

  const handleSave = () => {
    if (!text.trim()) {
      Alert.alert('Nothing to save', 'Write something first before saving.');
      return;
    }
    if (editingEntry) {
      const updated = entries.map((e) =>
        e.id === editingEntry
          ? { ...e, text, mood, updatedAt: new Date().toISOString() }
          : e
      );
      setEntries(updated);
      saveEntriesToStorage(updated);
      setEditingEntry(null);
      Alert.alert('Updated ✓', 'Your entry has been updated.');
    } else {
      const newEntry = {
        id: Date.now().toString(),
        text,
        mood,
        createdAt: new Date().toISOString(),
        updatedAt: null,
      };
      const updated = [newEntry, ...entries];
      setEntries(updated);
      saveEntriesToStorage(updated);
      Alert.alert('Saved ✓', 'Your entry has been saved privately on this device.');
    }
    setText('');
    setMood(null);
  };

  const handleDelete = (id) => {
    Alert.alert(
      'Delete entry?',
      'This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const updated = entries.filter((e) => e.id !== id);
            setEntries(updated);
            saveEntriesToStorage(updated);
            if (expandedEntry === id) setExpandedEntry(null);
          },
        },
      ]
    );
  };

  const handleEdit = (entry) => {
    setText(entry.text);
    setMood(entry.mood);
    setEditingEntry(entry.id);
    setView('write');
  };

  const handleClear = () => {
    Alert.alert(
      'Clear entry?',
      editingEntry ? 'This will discard your edits.' : "This will erase what you've written.",
      [
        { text: 'Keep writing', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => { setText(''); setMood(null); setEditingEntry(null); },
        },
      ]
    );
  };

  const nextPrompt = () => setPromptIndex((i) => (i + 1) % PROMPTS.length);
  const usePrompt = () => {
    setText((t) => t ? t + '\n\n' + PROMPTS[promptIndex] + '\n' : PROMPTS[promptIndex] + '\n');
  };

  // ── JOURNAL VIEW ────────────────────────────────────────────────
  if (view === 'journal') {
    return (
      <View style={styles.safe}>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
          <View style={styles.tabRow}>
            <TouchableOpacity onPress={() => setView('write')} style={styles.tabBtn}>
              <Text style={styles.tabBtnText}>← Write</Text>
            </TouchableOpacity>
            <Text style={styles.heading}>My Journal</Text>
            <Text style={styles.entryCount}>{entries.length} {entries.length === 1 ? 'entry' : 'entries'}</Text>
          </View>

          {entries.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>📓</Text>
              <Text style={styles.emptyTitle}>No entries yet</Text>
              <Text style={styles.emptyText}>
                Your saved journal entries will appear here. Start writing and tap Save.
              </Text>
            </View>
          ) : (
            entries.map((entry) => {
              const isExpanded = expandedEntry === entry.id;
              return (
                <TouchableOpacity
                  key={entry.id}
                  style={styles.entryCard}
                  onPress={() => setExpandedEntry(isExpanded ? null : entry.id)}
                  activeOpacity={0.85}
                >
                  <View style={styles.entryHeader}>
                    <View style={styles.entryMeta}>
                      {entry.mood && <Text style={styles.entryMoodEmoji}>{entry.mood.emoji}</Text>}
                      <View>
                        <Text style={styles.entryDate}>{formatDate(entry.createdAt)}</Text>
                        <Text style={styles.entryTime}>
                          {formatTime(entry.createdAt)}{entry.updatedAt ? '  · edited' : ''}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.entryChevron}>{isExpanded ? '▲' : '▼'}</Text>
                  </View>
                  <Text style={styles.entryPreview} numberOfLines={isExpanded ? undefined : 2}>
                    {entry.text}
                  </Text>
                  {isExpanded && (
                    <View style={styles.entryActions}>
                      <TouchableOpacity style={styles.entryActionBtn} onPress={() => handleEdit(entry)}>
                        <Text style={styles.entryActionEdit}>✏️  Edit</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={styles.entryActionBtn} onPress={() => handleDelete(entry.id)}>
                        <Text style={styles.entryActionDelete}>🗑  Delete</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })
          )}
        </ScrollView>
      </View>
    );
  }

  // ── WRITE VIEW ──────────────────────────────────────────────────
  return (
    <View style={styles.safe}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

        <View style={styles.tabRow}>
          <Text style={styles.heading}>Reflect</Text>
          <TouchableOpacity onPress={() => setView('journal')} style={styles.tabBtn}>
            <Text style={styles.tabBtnText}>
              📓 Journal{entries.length > 0 ? ` (${entries.length})` : ''}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.subheading}>
          {editingEntry ? 'Editing a saved entry' : 'This space is only for you'}
        </Text>

        {showPrivacyNote && !editingEntry && (
          <TouchableOpacity style={styles.privacyNote} onPress={() => setShowPrivacyNote(false)} activeOpacity={0.9}>
            <Text style={styles.privacyIcon}>🔒</Text>
            <Text style={styles.privacyText}>
              Entries are saved privately on this device only — never uploaded or shared.
            </Text>
            <Text style={styles.privacyDismiss}>✕</Text>
          </TouchableOpacity>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>How are you feeling?</Text>
          <View style={styles.moodRow}>
            {MOODS.map((m) => (
              <TouchableOpacity
                key={m.label}
                style={[styles.moodChip, mood?.label === m.label && styles.moodChipActive]}
                onPress={() => setMood(mood?.label === m.label ? null : m)}
                activeOpacity={0.8}
              >
                <Text style={styles.moodEmoji}>{m.emoji}</Text>
                <Text style={[styles.moodLabel, mood?.label === m.label && styles.moodLabelActive]}>
                  {m.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Writing prompt</Text>
          <View style={styles.promptCard}>
            <Text style={styles.promptText}>✏️  {PROMPTS[promptIndex]}</Text>
            <View style={styles.promptActions}>
              <TouchableOpacity onPress={usePrompt} style={styles.promptBtn}>
                <Text style={styles.promptBtnText}>Use this prompt</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={nextPrompt} style={[styles.promptBtn, styles.promptBtnOutline]}>
                <Text style={[styles.promptBtnText, { color: colors.textMuted }]}>Next →</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Your thoughts</Text>
          <TextInput
            style={styles.input}
            placeholder="Start typing... there are no wrong words here."
            placeholderTextColor={colors.textLight}
            value={text}
            onChangeText={setText}
            multiline
            textAlignVertical="top"
          />
          <View style={styles.inputFooter}>
            <Text style={styles.countText}>{wordCount} word{wordCount !== 1 ? 's' : ''}</Text>
            {text.length > 0 && (
              <TouchableOpacity onPress={handleClear}>
                <Text style={styles.clearText}>{editingEntry ? 'Discard edits' : 'Clear'}</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        <TouchableOpacity
          style={[styles.saveBtn, !text.trim() && styles.saveBtnDisabled]}
          onPress={handleSave}
          activeOpacity={0.85}
        >
          <Text style={styles.saveBtnText}>
            {editingEntry ? '✓  Update Entry' : '💾  Save Entry'}
          </Text>
        </TouchableOpacity>

        <View style={styles.closing}>
          <Text style={styles.closingText}>
            {mood
              ? `It's okay to feel ${mood.label.toLowerCase()}. Your feelings are valid and you are not alone. 💚`
              : "Whatever you're carrying, you don't have to carry it alone. 💚"}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background, paddingTop: Platform.OS === 'android' ? 25 : 0 },
  scroll: { flex: 1 },
  container: { padding: spacing.lg, paddingBottom: spacing.xxl, flexGrow: 1 },
  tabRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.sm },
  heading: { fontSize: 24, fontFamily: 'Georgia', fontWeight: '700', color: colors.text },
  entryCount: { fontSize: 12, color: colors.textLight, fontWeight: '500' },
  subheading: { fontSize: 14, color: colors.textMuted, marginBottom: spacing.lg, fontStyle: 'italic' },
  tabBtn: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.backgroundDeep,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tabBtnText: { fontSize: 13, fontWeight: '600', color: colors.primary },
  privacyNote: {
    flexDirection: 'row', alignItems: 'flex-start',
    backgroundColor: '#EBF4EE', borderRadius: radius.md, padding: spacing.md,
    marginBottom: spacing.lg, borderWidth: 1, borderColor: colors.primaryMuted, gap: spacing.sm,
  },
  privacyIcon: { fontSize: 16, marginTop: 1 },
  privacyText: { flex: 1, fontSize: 13, color: colors.primary, lineHeight: 19 },
  privacyDismiss: { fontSize: 14, color: colors.textLight, marginTop: 1 },
  section: { marginBottom: spacing.lg },
  sectionLabel: {
    fontSize: 13, fontWeight: '600', color: colors.textLight,
    textTransform: 'uppercase', letterSpacing: 1.1, marginBottom: spacing.sm,
  },
  moodRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  moodChip: {
    alignItems: 'center', backgroundColor: colors.surface, borderRadius: radius.md,
    padding: spacing.sm, minWidth: 68, borderWidth: 1.5, borderColor: colors.border, ...shadow.button,
  },
  moodChipActive: { borderColor: colors.primary, backgroundColor: '#EBF4EE' },
  moodEmoji: { fontSize: 24, marginBottom: 2 },
  moodLabel: { fontSize: 11, color: colors.textMuted, fontWeight: '500' },
  moodLabelActive: { color: colors.primary, fontWeight: '700' },
  promptCard: {
    backgroundColor: colors.surfaceWarm, borderRadius: radius.md, padding: spacing.md,
    borderLeftWidth: 3, borderLeftColor: colors.accent, ...shadow.card,
  },
  promptText: { fontSize: 15, color: colors.text, lineHeight: 22, fontStyle: 'italic', marginBottom: spacing.md },
  promptActions: { flexDirection: 'row', gap: spacing.sm },
  promptBtn: {
    backgroundColor: colors.accent, borderRadius: radius.pill,
    paddingVertical: spacing.xs + 2, paddingHorizontal: spacing.md,
  },
  promptBtnOutline: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.border },
  promptBtnText: { fontSize: 13, fontWeight: '600', color: '#fff' },
  input: {
    minHeight: 180, backgroundColor: colors.surface, borderRadius: radius.md,
    borderWidth: 1.5, borderColor: colors.border, padding: spacing.md,
    fontSize: 16, color: colors.text, lineHeight: 24, ...shadow.card,
  },
  inputFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.sm },
  countText: { fontSize: 12, color: colors.textLight },
  clearText: { fontSize: 12, color: colors.accent, fontWeight: '600' },
  saveBtn: {
    backgroundColor: colors.primary, borderRadius: radius.pill,
    paddingVertical: spacing.md, alignItems: 'center', marginBottom: spacing.lg, ...shadow.button,
  },
  saveBtnDisabled: { backgroundColor: colors.primaryMuted, opacity: 0.6 },
  saveBtnText: { fontSize: 16, fontWeight: '700', color: '#fff', letterSpacing: 0.3 },
  closing: { backgroundColor: colors.accentSoft, borderRadius: radius.lg, padding: spacing.md, marginTop: spacing.sm },
  closingText: { fontSize: 14, color: colors.textMuted, textAlign: 'center', lineHeight: 22, fontStyle: 'italic' },
  emptyState: { alignItems: 'center', paddingVertical: spacing.xxl },
  emptyEmoji: { fontSize: 48, marginBottom: spacing.md },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: spacing.sm },
  emptyText: { fontSize: 14, color: colors.textMuted, textAlign: 'center', lineHeight: 21 },
  entryCard: {
    backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.md,
    marginBottom: spacing.md, borderLeftWidth: 3, borderLeftColor: colors.primaryMuted, ...shadow.card,
  },
  entryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  entryMeta: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  entryMoodEmoji: { fontSize: 22 },
  entryDate: { fontSize: 14, fontWeight: '700', color: colors.text },
  entryTime: { fontSize: 11, color: colors.textLight, marginTop: 1 },
  entryChevron: { fontSize: 13, color: colors.textLight },
  entryPreview: { fontSize: 14, color: colors.textMuted, lineHeight: 21 },
  entryActions: {
    flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md,
    paddingTop: spacing.sm, borderTopWidth: 1, borderTopColor: colors.border,
  },
  entryActionBtn: {
    paddingVertical: spacing.xs + 2, paddingHorizontal: spacing.md,
    borderRadius: radius.pill, backgroundColor: colors.backgroundDeep,
    borderWidth: 1, borderColor: colors.border,
  },
  entryActionEdit: { fontSize: 13, fontWeight: '600', color: colors.primary },
  entryActionDelete: { fontSize: 13, fontWeight: '600', color: '#B85C38' },
});