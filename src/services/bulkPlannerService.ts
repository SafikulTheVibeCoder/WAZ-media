/**
 * Bulk Content Generation & Social Media Media Planner for WAZ MEDIA
 * Supports generating 1 week (7 days) or 1 full month (30 days) of structured
 * posters synchronized with Hijri calendar, Islamic occasions, and optimal post timings.
 */

import { BulkPosterScheduleItem, BulkMediaPlanResult, AspectRatio, ThemeId } from '../types';
import { getHijriDateDetails, detectIslamicOccasion } from './islamicCalendarService';
import { INITIAL_QUOTES } from '../data/quotes';
import { toBengaliNumber, formatLocalIsoDate } from '../utils/bengaliUtils';

const DAY_NAMES_BN = [
  'রবিবার',
  'সোমবার',
  'মঙ্গলবার',
  'বুধবার',
  'বৃহস্পতিবার',
  'শুক্রবার',
  'শনিবার',
];

const MONTH_NAMES_BN = [
  'জানুয়ারি',
  'ফেব্রুয়ারি',
  'মার্চ',
  'এপ্রিল',
  'মে',
  'জুন',
  'জুলাই',
  'আগস্ট',
  'সেপ্টেম্বর',
  'অক্টোবর',
  'নভেম্বর',
  'ডিসেম্বর',
];

function pickUnused(pool: typeof INITIAL_QUOTES, usedQuoteIds: Set<string>, seed: number) {
  const available = pool.filter((q) => !usedQuoteIds.has(q.id));
  if (available.length > 0) {
    return available[seed % available.length];
  }
  return null;
}

/**
 * Find the most contextually relevant unused quote for an event or topic
 */
function findBestQuoteForOccasion(
  category: string,
  preferredTopic: string | undefined,
  fallbackSeed: number,
  usedQuoteIds: Set<string>
) {
  // Try matching preferredTopic in quotes
  if (preferredTopic) {
    const topicMatches = INITIAL_QUOTES.filter(
      (q) =>
        q.topic?.toLowerCase().includes(preferredTopic.toLowerCase()) ||
        q.bn.toLowerCase().includes(preferredTopic.toLowerCase())
    );
    const chosen = pickUnused(topicMatches, usedQuoteIds, fallbackSeed);
    if (chosen) return chosen;
  }

  // Category matching
  if (category === 'jummah') {
    const jummahQuotes = INITIAL_QUOTES.filter((q) => q.cats.includes('জুমার দিন'));
    const chosen = pickUnused(jummahQuotes, usedQuoteIds, fallbackSeed);
    if (chosen) return chosen;
  }

  if (category === 'ramadan' || category === 'fasting') {
    const fastingQuotes = INITIAL_QUOTES.filter(
      (q) =>
        q.bn.includes('রোজা') ||
        q.bn.includes('রমজান') ||
        q.cats.includes('তাওবা ও ক্ষমা') ||
        q.cats.includes('সবর ও শোকর')
    );
    const chosen = pickUnused(fastingQuotes, usedQuoteIds, fallbackSeed);
    if (chosen) return chosen;
  }

  if (category === 'special_night' || category === 'eid') {
    const nightQuotes = INITIAL_QUOTES.filter(
      (q) => q.cats.includes('দোয়া') || q.cats.includes('তাওবা ও ক্ষমা')
    );
    const chosen = pickUnused(nightQuotes, usedQuoteIds, fallbackSeed);
    if (chosen) return chosen;
  }

  // General unused rotating seed across all verified quotes
  const fallbackUnused = pickUnused(INITIAL_QUOTES, usedQuoteIds, fallbackSeed);
  return fallbackUnused || INITIAL_QUOTES[fallbackSeed % INITIAL_QUOTES.length];
}

/**
 * Generate a complete, high-precision Bulk Media Plan for 1 week or 1 full month
 */
export function generateBulkMediaPlan(
  startDate: Date = new Date(),
  timeframe: 'week' | 'month' | 'ramadan_30' = 'week'
): BulkMediaPlanResult {
  const totalDays = timeframe === 'week' ? 7 : timeframe === 'ramadan_30' ? 30 : 30;
  const items: BulkPosterScheduleItem[] = [];
  const usedQuoteIds = new Set<string>();

  let specialEventsCount = 0;
  let jummahCount = 0;

  for (let i = 0; i < totalDays; i++) {
    const targetDate = new Date(startDate);
    targetDate.setDate(targetDate.getDate() + i);

    const hijri = getHijriDateDetails(targetDate);
    const occasion = detectIslamicOccasion(targetDate, hijri);
    const dayOfWeek = targetDate.getDay(); // 5 = Friday

    if (occasion.isSpecial) specialEventsCount++;
    if (occasion.category === 'jummah' || dayOfWeek === 5) jummahCount++;

    const quote = findBestQuoteForOccasion(
      occasion.category,
      occasion.preferredTopic,
      i * 7 + 3,
      usedQuoteIds
    );
    usedQuoteIds.add(quote.id);

    const dayName = DAY_NAMES_BN[dayOfWeek];

    const gDay = toBengaliNumber(targetDate.getDate());
    const gMonth = MONTH_NAMES_BN[targetDate.getMonth()];
    const gYear = toBengaliNumber(targetDate.getFullYear());
    const gregorianDate = `${gDay} ${gMonth} ${gYear} খ্রি.`;
    const gregorianIso = formatLocalIsoDate(targetDate);

    const posterId = `bulk_poster_${gregorianIso}_d${i + 1}`;

    const scheduleItem: BulkPosterScheduleItem = {
      posterId,
      dayIndex: i + 1,
      gregorianDate,
      gregorianIso,
      dayName,
      hijriDateFormatted: hijri.formattedBn,
      hijriDay: hijri.day,
      hijriMonthNumber: hijri.monthIndex,
      hijriMonthNameBn: hijri.monthNameBn,
      hijriYear: hijri.year,
      isSpecialOccasion: occasion.isSpecial,
      occasionName: occasion.name,
      occasionCategory: occasion.category,
      suggestedTheme: occasion.suggestedTheme as ThemeId,
      suggestedRatio: occasion.suggestedRatio as AspectRatio,
      quoteSnippet: {
        bn: quote.bn,
        ar: quote.ar,
        ref: quote.ref,
        topic: quote.topic || occasion.name,
      },
      recommendedPostTime: occasion.recommendedPostTime,
      publishingGuideline: occasion.guideline,
      status: 'planned',
    };

    items.push(scheduleItem);
  }

  const endTargetDate = new Date(startDate);
  endTargetDate.setDate(endTargetDate.getDate() + totalDays - 1);

  return {
    id: `plan_${Date.now()}_${timeframe}`,
    timeframe,
    startDateIso: formatLocalIsoDate(startDate),
    endDateIso: formatLocalIsoDate(endTargetDate),
    totalDays,
    specialEventsCount,
    jummahCount,
    items,
    generatedAt: Date.now(),
  };
}
