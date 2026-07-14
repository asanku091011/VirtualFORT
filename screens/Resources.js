import React from 'react';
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

const RESOURCES = [
  {
    category: 'In Crisis Now',
    color: '#B85C38',
    bgColor: '#FDF0EB',
    borderColor: '#E07050',
    items: [
      {
        title: 'Call or Text 988',
        subtitle: 'Suicide & Crisis Lifeline',
        description: 'Free, confidential support 24/7. Call or text 988 to talk with a crisis counselor.',
        action: 'Call 988',
        url: 'tel:988',
        emoji: '📞',
      },
      {
        title: 'Crisis Text Line',
        subtitle: 'Text HOME to 741741',
        description: 'Text-based crisis support available 24/7 — free and confidential.',
        action: 'Open Website',
        url: 'https://www.crisistextline.org/',
        emoji: '💬',
      },
    ],
  },
  {
    category: 'Ryan Bartel Foundation',
    color: '#3D6B4F',
    bgColor: '#EBF4EE',
    borderColor: '#5A8C6A',
    items: [
      {
        title: 'Ryan Bartel Foundation',
        subtitle: 'ryanbartelfoundation.org',
        description: 'Building resilient and connected young people. Find FORT events, resources, and more.',
        action: 'Visit Website',
        url: 'https://www.ryanbartelfoundation.org/',
        emoji: '🏕️',
      },
      {
        title: 'The FORT Program',
        subtitle: 'Safe spaces for teens',
        description: 'Find upcoming FORT workshops near you — safe spaces to connect, unwind, and belong.',
        action: 'Find Events',
        url: 'https://www.ryanbartelfoundation.org/fort',
        emoji: '🌿',
      },
      {
        title: 'Community Resources',
        subtitle: 'Local support & services',
        description: 'A curated list of mental health resources and community services for teens and families.',
        action: 'View Resources',
        url: 'https://www.ryanbartelfoundation.org/resources',
        emoji: '📦',
      },
    ],
  },
  {
    category: 'Learn & Explore',
    color: '#7A5C8B',
    bgColor: '#F4EFF8',
    borderColor: '#A07CBB',
    items: [
      {
        title: 'Teen Voices Blog',
        subtitle: 'Stories by teens, for teens',
        description: 'Real stories from young people navigating mental health — you are not alone.',
        action: 'Read Blog',
        url: 'https://www.ryanbartelfoundation.org/teen-voices',
        emoji: '✍️',
      },
      {
        title: 'On-Demand Library',
        subtitle: 'Videos, guides & more',
        description: 'Free resources to help with anxiety, stress, depression, and building resilience.',
        action: 'Explore Library',
        url: 'https://www.ryanbartelfoundation.org/resource-library',
        emoji: '📚',
      },
    ],
  },
];

export default function Resources() {
  const openLink = (url) => {
    Linking.openURL(url).catch(() => {
      alert('Could not open this link. Please try again.');
    });
  };

  return (
    <View style={styles.safe}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Resources</Text>
        <Text style={styles.subheading}>You don't have to figure this out alone</Text>

        {RESOURCES.map((section) => (
          <View key={section.category} style={styles.section}>
            <View style={[styles.sectionHeader, { backgroundColor: section.color }]}>
              <Text style={styles.sectionTitle}>{section.category}</Text>
            </View>
            {section.items.map((item, i) => (
              <View
                key={i}
                style={[
                  styles.card,
                  {
                    backgroundColor: section.bgColor,
                    borderLeftColor: section.borderColor,
                  },
                  i < section.items.length - 1 && styles.cardBorder,
                ]}
              >
                <View style={styles.cardTop}>
                  <Text style={styles.cardEmoji}>{item.emoji}</Text>
                  <View style={styles.cardTextBlock}>
                    <Text style={[styles.cardTitle, { color: section.color }]}>{item.title}</Text>
                    <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
                  </View>
                </View>
                <Text style={styles.cardDescription}>{item.description}</Text>
                <TouchableOpacity
                  style={[styles.actionBtn, { backgroundColor: section.color }]}
                  onPress={() => openLink(item.url)}
                  activeOpacity={0.85}
                >
                  <Text style={styles.actionBtnText}>{item.action} →</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        ))}

        {/* Footer note */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            🏡  Remember: reaching out is a sign of strength. The FORT and these resources exist because you matter.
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
    marginBottom: spacing.xl,
    fontStyle: 'italic',
  },
  section: {
    marginBottom: spacing.xl,
    borderRadius: radius.lg,
    overflow: 'hidden',
    ...shadow.card,
  },
  sectionHeader: {
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#fff',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  card: {
    padding: spacing.md,
    borderLeftWidth: 3,
  },
  cardBorder: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.06)',
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  cardEmoji: { fontSize: 22, marginTop: 1, width: 28 },
  cardTextBlock: { flex: 1 },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'Georgia',
    marginBottom: 2,
  },
  cardSubtitle: {
    fontSize: 12,
    color: colors.textMuted,
    fontWeight: '500',
  },
  cardDescription: {
    fontSize: 13,
    color: colors.textMuted,
    lineHeight: 19,
    marginBottom: spacing.md,
  },
  actionBtn: {
    alignSelf: 'flex-start',
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
  },
  actionBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#fff',
  },
  footer: {
    backgroundColor: colors.accentSoft,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  footerText: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
    fontStyle: 'italic',
  },
});