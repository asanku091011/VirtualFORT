import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  Linking,
  ActivityIndicator,
} from 'react-native';
import { supabase } from '../supabase';
import { colors, spacing, radius, shadow } from '../theme';

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
];

const isSameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const formatTime = (timeStr) => {
  // timeStr expected as "14:00" 24hr format
  if (!timeStr) return '';
  const [h, m] = timeStr.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 || 12;
  return `${hour}:${m.toString().padStart(2, '0')} ${ampm}`;
};

const formatFullDate = (dateStr) => {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  });
};

export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [view, setView] = useState('list'); // 'list' | 'calendar'
  const [selectedDate, setSelectedDate] = useState(null);
  const [calendarMonth, setCalendarMonth] = useState(new Date());

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('date', { ascending: true });

      if (error) throw error;

      setEvents(data);

    } catch (e) {
      setError('Could not load events. Please check your connection and try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  // Filter to upcoming events only (today and future)
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingEvents = events.filter((e) => new Date(e.date + 'T00:00:00') >= today);

  // Events for a given date string
  const eventsOnDate = (dateStr) =>
    events.filter((e) => e.date === dateStr);

  // Events for selected date in calendar
  const selectedDateStr = selectedDate
    ? `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`
    : null;
  const selectedEvents = selectedDateStr ? eventsOnDate(selectedDateStr) : [];

  // Build calendar grid for current month
  const buildCalendarDays = () => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let d = 1; d <= daysInMonth; d++) days.push(d);
    return days;
  };

  const calendarDays = buildCalendarDays();

  const prevMonth = () => {
    setCalendarMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1));
    setSelectedDate(null);
  };

  const nextMonth = () => {
    setCalendarMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1));
    setSelectedDate(null);
  };

  const hasEvent = (day) => {
    if (!day) return false;
    const dateStr = `${calendarMonth.getFullYear()}-${String(calendarMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.some((e) => e.date === dateStr);
  };

  const isToday = (day) => {
    if (!day) return false;
    const now = new Date();
    return (
      day === now.getDate() &&
      calendarMonth.getMonth() === now.getMonth() &&
      calendarMonth.getFullYear() === now.getFullYear()
    );
  };

  const isSelected = (day) => {
    if (!day || !selectedDate) return false;
    return (
      day === selectedDate.getDate() &&
      calendarMonth.getMonth() === selectedDate.getMonth() &&
      calendarMonth.getFullYear() === selectedDate.getFullYear()
    );
  };

  // ── EVENT CARD ───────────────────────────────────────────────────
  const EventCard = ({ event }) => (
    <View style={styles.eventCard}>
      <View style={styles.eventDateBadge}>
        <Text style={styles.eventDateMonth}>
          {MONTHS[new Date(event.date + 'T00:00:00').getMonth()].slice(0, 3).toUpperCase()}
        </Text>
        <Text style={styles.eventDateDay}>
          {new Date(event.date + 'T00:00:00').getDate()}
        </Text>
      </View>
      <View style={styles.eventInfo}>
        <Text style={styles.eventTitle}>{event.title}</Text>
        {event.start_time && (
          <Text style={styles.eventMeta}>
            🕐 {formatTime(event.start_time)}
            {event.end_time ? ` – ${formatTime(event.end_time)}` : ''}
          </Text>
        )}
        {event.location && (
          <Text style={styles.eventMeta}>📍 {event.location}</Text>
        )}
        {event.description ? (
          <Text style={styles.eventDescription}>{event.description}</Text>
        ) : null}
        <TouchableOpacity
          style={styles.registerBtn}
          onPress={() => Linking.openURL(event.register_url || 'https://www.ryanbartelfoundation.org/fort')}
          activeOpacity={0.85}
        >
          <Text style={styles.registerBtnText}>Register on Website →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // ── LOADING / ERROR ──────────────────────────────────────────────
  if (loading) {
    return (
      <View style={styles.centerScreen}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Loading events...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerScreen}>
        <Text style={styles.errorEmoji}>😕</Text>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={fetchEvents}>
          <Text style={styles.retryBtnText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.safe}>
      {/* View toggle */}
      <View style={styles.toggleRow}>
        <TouchableOpacity
          style={[styles.toggleBtn, view === 'list' && styles.toggleBtnActive]}
          onPress={() => setView('list')}
        >
          <Text style={[styles.toggleBtnText, view === 'list' && styles.toggleBtnTextActive]}>
            📋 Upcoming
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleBtn, view === 'calendar' && styles.toggleBtnActive]}
          onPress={() => setView('calendar')}
        >
          <Text style={[styles.toggleBtnText, view === 'calendar' && styles.toggleBtnTextActive]}>
            📅 Calendar
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

        {/* ── LIST VIEW ── */}
        {view === 'list' && (
          <>
            <Text style={styles.heading}>Upcoming Events</Text>
            <Text style={styles.subheading}>Find a FORT near you</Text>

            {upcomingEvents.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyEmoji}>📭</Text>
                <Text style={styles.emptyTitle}>No upcoming events</Text>
                <Text style={styles.emptyText}>Check back soon — new FORT events are added regularly.</Text>
                <TouchableOpacity
                  style={styles.websiteBtn}
                  onPress={() => Linking.openURL('https://www.ryanbartelfoundation.org/fort')}
                >
                  <Text style={styles.websiteBtnText}>View Website →</Text>
                </TouchableOpacity>
              </View>
            ) : (
              upcomingEvents.map((event) => <EventCard key={event.id} event={event} />)
            )}
          </>
        )}

        {/* ── CALENDAR VIEW ── */}
        {view === 'calendar' && (
          <>
            {/* Month navigation */}
            <View style={styles.monthNav}>
              <TouchableOpacity onPress={prevMonth} style={styles.monthNavBtn}>
                <Text style={styles.monthNavArrow}>‹</Text>
              </TouchableOpacity>
              <Text style={styles.monthTitle}>
                {MONTHS[calendarMonth.getMonth()]} {calendarMonth.getFullYear()}
              </Text>
              <TouchableOpacity onPress={nextMonth} style={styles.monthNavBtn}>
                <Text style={styles.monthNavArrow}>›</Text>
              </TouchableOpacity>
            </View>

            {/* Day of week headers */}
            <View style={styles.calendarGrid}>
              {DAYS_OF_WEEK.map((d) => (
                <Text key={d} style={styles.dayHeader}>{d}</Text>
              ))}

              {/* Calendar day cells */}
              {calendarDays.map((day, i) => (
                <TouchableOpacity
                  key={i}
                  style={[
                    styles.dayCell,
                    isToday(day) && styles.dayCellToday,
                    isSelected(day) && styles.dayCellSelected,
                    !day && styles.dayCellEmpty,
                  ]}
                  onPress={() => {
                    if (!day) return;
                    setSelectedDate(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), day));
                  }}
                  activeOpacity={day ? 0.7 : 1}
                >
                  {day ? (
                    <>
                      <Text style={[
                        styles.dayNumber,
                        isToday(day) && styles.dayNumberToday,
                        isSelected(day) && styles.dayNumberSelected,
                      ]}>
                        {day}
                      </Text>
                      {hasEvent(day) && (
                        <View style={[
                          styles.eventDot,
                          isSelected(day) && styles.eventDotSelected,
                        ]} />
                      )}
                    </>
                  ) : null}
                </TouchableOpacity>
              ))}
            </View>

            {/* Selected day events */}
            {selectedDate && (
              <View style={styles.selectedDaySection}>
                <Text style={styles.selectedDayTitle}>
                  {formatFullDate(selectedDateStr)}
                </Text>
                {selectedEvents.length === 0 ? (
                  <Text style={styles.noEventsText}>No events on this day.</Text>
                ) : (
                  selectedEvents.map((event) => <EventCard key={event.id} event={event} />)
                )}
              </View>
            )}

            {!selectedDate && (
              <Text style={styles.tapHint}>
                Tap a date to see events · Green dot = event scheduled
              </Text>
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background, paddingTop: Platform.OS === 'android' ? 25 : 0 },
  scroll: { flex: 1 },
  container: { padding: spacing.lg, paddingBottom: spacing.xxl, flexGrow: 1 },
  centerScreen: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background, padding: spacing.xl },

  // Toggle
  toggleRow: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundDeep,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  toggleBtnActive: {
    borderBottomWidth: 3,
    borderBottomColor: colors.primary,
    backgroundColor: colors.background,
  },
  toggleBtnText: { fontSize: 14, fontWeight: '600', color: colors.textMuted },
  toggleBtnTextActive: { color: colors.primary },

  heading: { fontSize: 26, fontFamily: 'Georgia', fontWeight: '700', color: colors.text, marginBottom: spacing.xs },
  subheading: { fontSize: 14, color: colors.textMuted, marginBottom: spacing.lg, fontStyle: 'italic' },

  // Event card
  eventCard: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    gap: spacing.md,
    ...shadow.card,
  },
  eventDateBadge: {
    width: 52,
    height: 60,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  eventDateMonth: { fontSize: 11, fontWeight: '700', color: colors.primaryMuted, letterSpacing: 0.5 },
  eventDateDay: { fontSize: 24, fontWeight: '700', color: '#fff', lineHeight: 28 },
  eventInfo: { flex: 1 },
  eventTitle: { fontSize: 16, fontWeight: '700', fontFamily: 'Georgia', color: colors.text, marginBottom: spacing.xs },
  eventMeta: { fontSize: 13, color: colors.textMuted, marginBottom: 3 },
  eventDescription: { fontSize: 13, color: colors.textMuted, lineHeight: 19, marginTop: spacing.xs, marginBottom: spacing.sm },
  registerBtn: {
    alignSelf: 'flex-start',
    marginTop: spacing.sm,
    backgroundColor: colors.accent,
    borderRadius: radius.pill,
    paddingVertical: spacing.xs + 1,
    paddingHorizontal: spacing.md,
  },
  registerBtnText: { fontSize: 13, fontWeight: '700', color: '#fff' },

  // Empty / error states
  emptyState: { alignItems: 'center', paddingVertical: spacing.xxl },
  emptyEmoji: { fontSize: 48, marginBottom: spacing.md },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: spacing.sm },
  emptyText: { fontSize: 14, color: colors.textMuted, textAlign: 'center', lineHeight: 21, marginBottom: spacing.lg },
  websiteBtn: {
    backgroundColor: colors.primary, borderRadius: radius.pill,
    paddingVertical: spacing.sm, paddingHorizontal: spacing.xl,
  },
  websiteBtnText: { fontSize: 14, fontWeight: '700', color: '#fff' },
  loadingText: { marginTop: spacing.md, fontSize: 15, color: colors.textMuted },
  errorEmoji: { fontSize: 48, marginBottom: spacing.md },
  errorText: { fontSize: 15, color: colors.textMuted, textAlign: 'center', lineHeight: 22, marginBottom: spacing.lg },
  retryBtn: {
    backgroundColor: colors.primary, borderRadius: radius.pill,
    paddingVertical: spacing.sm, paddingHorizontal: spacing.xl,
  },
  retryBtnText: { fontSize: 14, fontWeight: '700', color: '#fff' },

  // Calendar
  monthNav: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.md },
  monthNavBtn: { padding: spacing.sm },
  monthNavArrow: { fontSize: 28, color: colors.primary, fontWeight: '300' },
  monthTitle: { fontSize: 20, fontWeight: '700', fontFamily: 'Georgia', color: colors.text },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.sm,
    marginBottom: spacing.lg,
    ...shadow.card,
  },
  dayHeader: {
    width: '14.28%',
    textAlign: 'center',
    fontSize: 11,
    fontWeight: '700',
    color: colors.textLight,
    paddingVertical: spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: radius.sm,
  },
  dayCellEmpty: { backgroundColor: 'transparent' },
  dayCellToday: { backgroundColor: colors.accentSoft },
  dayCellSelected: { backgroundColor: colors.primary },
  dayNumber: { fontSize: 14, color: colors.text, fontWeight: '500' },
  dayNumberToday: { color: colors.accent, fontWeight: '700' },
  dayNumberSelected: { color: '#fff', fontWeight: '700' },
  eventDot: {
    width: 5, height: 5, borderRadius: 3,
    backgroundColor: colors.primary, marginTop: 2,
  },
  eventDotSelected: { backgroundColor: '#fff' },
  selectedDaySection: { marginTop: spacing.sm },
  selectedDayTitle: {
    fontSize: 16, fontWeight: '700', fontFamily: 'Georgia',
    color: colors.text, marginBottom: spacing.md,
  },
  noEventsText: { fontSize: 14, color: colors.textMuted, fontStyle: 'italic' },
  tapHint: {
    fontSize: 12, color: colors.textLight, textAlign: 'center',
    marginTop: spacing.sm, fontStyle: 'italic',
  },
});