import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  Linking,
} from 'react-native';
import { colors, spacing, radius, shadow } from '../theme';

const RECHARGE_OPTIONS = [
  {
    category: 'Music & Sound',
    emoji: '🎵',
    color: '#5A8C6A',
    items: [
      {
        title: 'Lofi Hip Hop — Chill Beats',
        description: 'Relaxing background music for studying or unwinding',
        url: 'https://www.youtube.com/watch?v=5qap5aO4i9A',
        duration: 'Long mix',
      },
      {
        title: 'Nature Sounds — Forest Rain',
        description: 'Gentle rain in a forest to soothe your mind',
        url: 'https://www.youtube.com/watch?v=mPZkdNFkNps',
        duration: 'Long mix',
      },
      {
        title: '432 Hz Healing Frequency',
        description: 'Calm, meditative tones to help you reset',
        url: 'https://www.youtube.com/watch?v=FNqpVoZHVuU',
        duration: '3 hours',
      },
    ],
  },
  {
    category: 'Movement',
    emoji: '🧘',
    color: '#3D6B4F',
    items: [
      {
        title: '5-Min Morning Yoga Stretch',
        description: 'A gentle wake-up flow anyone can do',
        url: 'https://www.youtube.com/watch?v=4vTJHUDB5ak',
        duration: '5 min',
      },
      {
        title: 'Desk Stretches for Stress Relief',
        description: 'Quick stretches you can do anywhere',
        url: 'https://www.youtube.com/watch?v=M1lVEcjfhFY',
        duration: '10 min',
      },
      {
        title: 'Walk & Breathe Mindfully',
        description: 'A guided mindful walking meditation',
        url: 'https://www.youtube.com/watch?v=u4gZgnmGKuc',
        duration: '15 min',
      },
    ],
  },
  {
    category: 'Guided Rest',
    emoji: '🌙',
    color: '#7A5C8B',
    items: [
      {
        title: 'Body Scan Meditation',
        description: 'A gentle scan to release tension from head to toe',
        url: 'https://www.youtube.com/watch?v=zd8potRqgkE',
        duration: '10 min',
      },
      {
        title: '5-Min Guided Breathing',
        description: 'Deep breathing to lower your heart rate',
        url: 'https://www.youtube.com/watch?v=dbONFkAFRV8',
        duration: '5 min',
      },
      {
        title: 'Sleep Meditation for Teens',
        description: 'Wind down and fall asleep peacefully',
        url: 'https://www.youtube.com/watch?v=m3mYFOZVVmE',
        duration: '20 min',
      },
    ],
  },
];

const QUICK_TIPS = [
  "Step outside for 5 minutes of fresh air 🌿",
  "Drink a full glass of water slowly 💧",
  "Put your phone face-down for 10 minutes 📵",
  "Write down 3 things you can see right now 👁",
  "Stretch your arms above your head and breathe deeply 🙆",
  "Text someone you care about just to say hi 💬",
];

export default function Recharge() {
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [tipIndex, setTipIndex] = useState(0);

  const openLink = (url) => {
    Linking.openURL(url).catch(() => {
      alert('Could not open this link. Please try again.');
    });
  };

  const nextTip = () => setTipIndex((i) => (i + 1) % QUICK_TIPS.length);

  return (
    <View style={styles.safe}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Recharge</Text>
        <Text style={styles.subheading}>Rest is not lazy — it's necessary</Text>

        {/* Quick tip card */}
        <TouchableOpacity style={styles.tipCard} onPress={nextTip} activeOpacity={0.85}>
          <Text style={styles.tipLabel}>⚡ Quick reset</Text>
          <Text style={styles.tipText}>{QUICK_TIPS[tipIndex]}</Text>
          <Text style={styles.tipTap}>Tap for another →</Text>
        </TouchableOpacity>

        {/* Recharge categories */}
        <Text style={styles.sectionLabel}>Choose what you need</Text>
        {RECHARGE_OPTIONS.map((cat) => {
          const isOpen = expandedCategory === cat.category;
          return (
            <View key={cat.category} style={styles.categoryBlock}>
              <TouchableOpacity
                style={[styles.categoryHeader, isOpen && { backgroundColor: cat.color }]}
                onPress={() => setExpandedCategory(isOpen ? null : cat.category)}
                activeOpacity={0.85}
              >
                <Text style={styles.categoryEmoji}>{cat.emoji}</Text>
                <Text style={[styles.categoryTitle, isOpen && { color: '#fff' }]}>
                  {cat.category}
                </Text>
                <Text style={[styles.categoryChevron, isOpen && { color: '#fff' }]}>
                  {isOpen ? '▲' : '▼'}
                </Text>
              </TouchableOpacity>

              {isOpen && (
                <View style={styles.itemsList}>
                  {cat.items.map((item, i) => (
                    <TouchableOpacity
                      key={i}
                      style={styles.item}
                      onPress={() => openLink(item.url)}
                      activeOpacity={0.8}
                    >
                      <View style={styles.itemContent}>
                        <Text style={styles.itemTitle}>{item.title}</Text>
                        <Text style={styles.itemDescription}>{item.description}</Text>
                      </View>
                      <View style={[styles.durationBadge, { backgroundColor: cat.color + '22' }]}>
                        <Text style={[styles.durationText, { color: cat.color }]}>
                          {item.duration}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          );
        })}

        {/* Closing note */}
        <View style={styles.closing}>
          <Text style={styles.closingText}>
            💚  Taking care of yourself is how you show up for others. You deserve this time.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background, paddingTop: Platform.OS === 'android' ? 25 : 0 },
  container: { padding: spacing.lg, paddingBottom: spacing.xxl, flexGrow: 1 },
  scroll: { flex: 1 },
  heading: {
    fontSize: 28,
    fontFamily: 'Georgia',
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subheading: {
    fontSize: 14,
    color: colors.textMuted,
    marginBottom: spacing.lg,
    fontStyle: 'italic',
  },
  tipCard: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    ...shadow.card,
  },
  tipLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primaryMuted,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: spacing.sm,
  },
  tipText: {
    fontSize: 17,
    fontFamily: 'Georgia',
    color: colors.textOnDark,
    lineHeight: 25,
    marginBottom: spacing.sm,
  },
  tipTap: {
    fontSize: 12,
    color: colors.primaryMuted,
    textAlign: 'right',
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textLight,
    textTransform: 'uppercase',
    letterSpacing: 1.1,
    marginBottom: spacing.md,
  },
  categoryBlock: {
    marginBottom: spacing.sm,
    borderRadius: radius.md,
    overflow: 'hidden',
    ...shadow.card,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.md,
    gap: spacing.sm,
  },
  categoryEmoji: { fontSize: 22, width: 30, textAlign: 'center' },
  categoryTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
    fontFamily: 'Georgia',
  },
  categoryChevron: { fontSize: 14, color: colors.textLight },
  itemsList: {
    backgroundColor: colors.surfaceWarm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.md,
  },
  itemContent: { flex: 1 },
  itemTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 3,
  },
  itemDescription: {
    fontSize: 12,
    color: colors.textMuted,
    lineHeight: 17,
  },
  durationBadge: {
    paddingVertical: 4,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.pill,
  },
  durationText: {
    fontSize: 11,
    fontWeight: '700',
  },
  closing: {
    marginTop: spacing.lg,
    backgroundColor: colors.accentSoft,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  closingText: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
    fontStyle: 'italic',
  },
});