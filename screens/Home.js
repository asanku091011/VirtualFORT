import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import { supabase } from '../supabase';
import { colors, spacing, radius, shadow } from '../theme';

const NAV_ITEMS = [
  { screen: 'Breathe',   emoji: '🧘', label: 'Breathe',   description: 'Calm your nervous system',    color: '#3D6B4F' },
  { screen: 'Reframe',   emoji: '🧠', label: 'Reframe',   description: 'Shift your perspective',       color: '#5A8C6A' },
  { screen: 'Reflect',   emoji: '📓', label: 'Reflect',   description: "Write what you're feeling",    color: '#C4813A' },
  { screen: 'Recharge',  emoji: '🎧', label: 'Recharge',  description: 'Rest and restore',             color: '#7A9E7E' },
  { screen: 'Resources', emoji: '📦', label: 'Resources', description: 'Find support & help',          color: '#8B6914' },
  { screen: 'Events',    emoji: '📅', label: 'Events',    description: 'Upcoming FORT events',         color: '#3D6B4F' },
];

const MONTHS_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export default function Home({ navigation }) {
  const [nextEvent, setNextEvent] = useState(null);

  useEffect(() => {
    fetchNextEvent();
  }, []);

  const fetchNextEvent = async () => {
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('date', { ascending: true });

      if (error) throw error;

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const upcoming = data.filter(
        (e) => new Date(e.date + 'T00:00:00') >= today
      );

      if (upcoming.length > 0) {
        setNextEvent(upcoming[0]);
      }

    } catch (e) {
      // Silently fail
      console.log("Failed to load next event:", e);
    }
  };

  const formatTime = (timeStr) => {
    if (!timeStr) return '';
    const [h, m] = timeStr.split(':').map(Number);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hour = h % 12 || 12;
    return `${hour}:${m.toString().padStart(2, '0')} ${ampm}`;
  };

  const getDaysUntil = (dateStr) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const event = new Date(dateStr + 'T00:00:00');
    const diff = Math.round((event - today) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Tomorrow';
    if (diff <= 7) return `In ${diff} days`;
    if (diff <= 30) return `In ${Math.round(diff / 7)} week${Math.round(diff / 7) !== 1 ? 's' : ''}`;
    return `In ${Math.round(diff / 30)} month${Math.round(diff / 30) !== 1 ? 's' : ''}`;
  };

  return (
    <View style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        alwaysBounceVertical={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Image source={require('../assets/FORTLogo.png')} style={styles.logo} resizeMode="contain" />
          <Text style={styles.title}>Welcome to Your FORT</Text>
          <Text style={styles.subtitle}>A safe place for strength, support, and reflection</Text>
        </View>

        <View style={styles.divider} />

        {/* Next Upcoming Event */}
        {nextEvent && (
          <>
            <View style={styles.sectionRow}>
              <Text style={styles.sectionLabel}>Next FORT Event</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Events')}>
                <Text style={styles.seeAll}>See all →</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.eventPreviewCard}
              onPress={() => navigation.navigate('Events')}
              activeOpacity={0.8}
            >
              <View style={styles.eventPreviewBadge}>
                <Text style={styles.eventPreviewMonth}>
                  {MONTHS_SHORT[new Date(nextEvent.date + 'T00:00:00').getMonth()]}
                </Text>
                <Text style={styles.eventPreviewDay}>
                  {new Date(nextEvent.date + 'T00:00:00').getDate()}
                </Text>
              </View>
              <View style={styles.eventPreviewInfo}>
                <Text style={styles.eventPreviewTitle} numberOfLines={1}>
                  {nextEvent.title}
                </Text>
                {nextEvent.location ? (
                  <Text style={styles.eventPreviewMeta} numberOfLines={1}>
                    📍 {nextEvent.location}
                  </Text>
                ) : null}
                {nextEvent.start_time ? (
                  <Text style={styles.eventPreviewMeta}>
                    🕐 {formatTime(nextEvent.start_time)}
                  </Text>
                ) : null}
              </View>
              <View style={styles.eventDaysUntil}>
                <Text style={styles.eventDaysUntilText}>
                  {getDaysUntil(nextEvent.date)}
                </Text>
              </View>
            </TouchableOpacity>

            <View style={styles.divider} />
          </>
        )}

        {/* Nav Cards */}
        <Text style={styles.sectionLabel}>What do you need right now?</Text>
        <View style={styles.cardGrid}>
          {NAV_ITEMS.map((item) => (
            <TouchableOpacity
              key={item.screen}
              style={[styles.card, { borderLeftColor: item.color }]}
              onPress={() => navigation.navigate(item.screen)}
              activeOpacity={0.75}
            >
              <Text style={styles.cardEmoji}>{item.emoji}</Text>
              <View style={styles.cardText}>
                <Text style={[styles.cardLabel, { color: item.color }]}>{item.label}</Text>
                <Text style={styles.cardDescription}>{item.description}</Text>
              </View>
              <Text style={[styles.cardArrow, { color: item.color }]}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>You are not alone. This is your safe place. 🏡</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background, paddingTop: Platform.OS === 'android' ? 25 : 0 },
  scroll: { flex: 1 },
  container: { padding: spacing.lg, paddingBottom: spacing.xxl, flexGrow: 1 },
  header: { alignItems: 'center', paddingTop: spacing.md, paddingBottom: spacing.lg },
  logo: { width: 220, height: 100, marginBottom: spacing.md },
  title: {
    fontSize: 26, fontFamily: 'Georgia', fontWeight: '700',
    color: colors.text, textAlign: 'center', letterSpacing: 0.3, marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 15, color: colors.textMuted, textAlign: 'center',
    lineHeight: 22, paddingHorizontal: spacing.lg,
  },
  divider: {
    height: 2, backgroundColor: colors.accentSoft,
    borderRadius: 1, marginVertical: spacing.md,
  },
  sectionRow: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', marginBottom: spacing.sm,
  },
  sectionLabel: {
    fontSize: 13, fontWeight: '600', color: colors.textLight,
    textTransform: 'uppercase', letterSpacing: 1.2, marginLeft: spacing.xs,
  },
  seeAll: { fontSize: 13, fontWeight: '600', color: colors.primary },

  // Event preview card
  eventPreviewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.sm,
    marginBottom: spacing.sm,
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
    gap: spacing.sm,
    ...shadow.card,
  },
  eventPreviewBadge: {
    width: 48,
    height: 54,
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  eventPreviewMonth: { fontSize: 10, fontWeight: '700', color: colors.primaryMuted, letterSpacing: 0.5 },
  eventPreviewDay: { fontSize: 22, fontWeight: '700', color: '#fff' },
  eventPreviewInfo: { flex: 1 },
  eventPreviewTitle: { fontSize: 14, fontWeight: '700', color: colors.text, marginBottom: 2 },
  eventPreviewMeta: { fontSize: 12, color: colors.textMuted },
  eventDaysUntil: {
    backgroundColor: colors.accentSoft,
    borderRadius: radius.pill,
    paddingVertical: 4,
    paddingHorizontal: spacing.sm,
  },
  eventDaysUntilText: {
    fontSize: 11, fontWeight: '700', color: colors.accent,
  },

  // Nav cards
  cardGrid: { gap: spacing.sm, marginTop: spacing.sm },
  card: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface,
    borderRadius: radius.md, padding: spacing.md, borderLeftWidth: 4,
    ...shadow.card, marginBottom: spacing.xs,
  },
  cardEmoji: { fontSize: 28, marginRight: spacing.md, width: 40, textAlign: 'center' },
  cardText: { flex: 1 },
  cardLabel: { fontSize: 17, fontWeight: '700', fontFamily: 'Georgia', marginBottom: 2 },
  cardDescription: { fontSize: 13, color: colors.textMuted, lineHeight: 18 },
  cardArrow: { fontSize: 26, fontWeight: '300', marginLeft: spacing.sm },
  footer: {
    marginTop: spacing.xl, backgroundColor: colors.accentSoft,
    borderRadius: radius.lg, padding: spacing.md, alignItems: 'center',
  },
  footerText: {
    fontSize: 14, color: colors.textMuted, textAlign: 'center',
    fontStyle: 'italic', lineHeight: 20,
  },
});